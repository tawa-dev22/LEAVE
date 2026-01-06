const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { body, validationResult } = require('express-validator');
const { authenticate, requireSupervisor } = require('../middleware/auth');
const Leave = require('../models/Leave');
const leaveCalculationService = require('../services/leaveCalculationService');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/leave-attachments/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images, PDF, and documents are allowed.'));
    }
  }
});

// Apply for leave
router.post('/', authenticate, upload.single('attachment'), [
  body('leave_type').isIn(['vacation', 'annual', 'sick', 'maternity', 'manpower', 'special']),
  body('start_date').isISO8601(),
  body('end_date').isISO8601(),
  body('reason').notEmpty().withMessage('Reason is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { leave_type, start_date, end_date, reason } = req.body;

    const days = leaveCalculationService.calculateWorkingDays(start_date, end_date, leave_type);

    const eligibilityErrors = await leaveCalculationService.checkEligibility(
      req.user._id,
      leave_type,
      days,
      start_date
    );

    if (eligibilityErrors.length > 0) {
      return res.status(422).json({ errors: eligibilityErrors });
    }

    const balanceErrors = await leaveCalculationService.checkBalance(
      req.user._id,
      leave_type,
      days
    );

    if (balanceErrors.length > 0) {
      return res.status(422).json({ errors: balanceErrors });
    }

    const isOverlapping = await leaveCalculationService.checkOverlapping(
      req.user._id,
      start_date,
      end_date
    );

    if (isOverlapping) {
      return res.status(422).json({ errors: ['You have an overlapping leave request.'] });
    }

    const attachment = req.file ? req.file.path : null;

    const leave = await Leave.create({
      user_id: req.user._id,
      leave_type,
      start_date,
      end_date,
      days,
      reason,
      attachment,
      status: 'pending'
    });

    res.status(201).json({
      message: 'Leave application submitted successfully',
      leave
    });
  } catch (error) {
    console.error('Leave application error:', error);
    res.status(500).json({ message: 'Failed to submit leave application' });
  }
});

// Get user's leave history
router.get('/', authenticate, async (req, res) => {
  try {
    const leaves = await Leave.find({ user_id: req.user._id })
      .populate('approved_by', 'name employee_id')
      .sort({ createdAt: -1 });
    res.json({ leaves });
  } catch (error) {
    console.error('Get leaves error:', error);
    res.status(500).json({ message: 'Failed to fetch leaves' });
  }
});

// Get pending leaves (Supervisor/Admin)
router.get('/pending', authenticate, requireSupervisor, async (req, res) => {
  try {
    const leaves = await Leave.find({ status: 'pending' })
      .populate('user_id', 'name employee_id department')
      .sort({ createdAt: 1 });
    res.json({ leaves });
  } catch (error) {
    console.error('Get pending leaves error:', error);
    res.status(500).json({ message: 'Failed to fetch pending leaves' });
  }
});

// Get leave details
router.get('/:id', authenticate, async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id)
      .populate('user_id', 'name employee_id department')
      .populate('approved_by', 'name employee_id');

    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }

    if (leave.user_id._id.toString() !== req.user._id.toString() && !['Supervisor', 'Admin'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    res.json({ leave });
  } catch (error) {
    console.error('Get leave error:', error);
    res.status(500).json({ message: 'Failed to fetch leave' });
  }
});

// Approve/reject leave
router.patch('/:id/approve-reject', authenticate, requireSupervisor, [
  body('status').isIn(['approved', 'rejected']),
  body('supervisor_remarks').optional().isString()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }

    if (leave.status !== 'pending') {
      return res.status(422).json({ message: 'Leave request has already been processed' });
    }

    const { status, supervisor_remarks } = req.body;

    leave.status = status;
    leave.supervisor_remarks = supervisor_remarks || null;
    leave.approved_by = req.user._id;
    leave.approved_at = new Date();
    await leave.save();

    if (status === 'approved') {
      await leaveCalculationService.deductLeave(leave);
    }

    res.json({
      message: `Leave request ${status} successfully`,
      leave
    });
  } catch (error) {
    console.error('Approve/reject error:', error);
    res.status(500).json({ message: 'Failed to process leave request' });
  }
});

// Cancel leave (only if pending)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }

    if (leave.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    if (leave.status !== 'pending') {
      return res.status(422).json({ message: 'Only pending leave requests can be cancelled' });
    }

    await Leave.findByIdAndDelete(req.params.id);

    res.json({ message: 'Leave request cancelled successfully' });
  } catch (error) {
    console.error('Cancel leave error:', error);
    res.status(500).json({ message: 'Failed to cancel leave request' });
  }
});

module.exports = router;
