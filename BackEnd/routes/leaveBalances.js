const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const LeaveBalance = require('../models/LeaveBalance');
const leaveCalculationService = require('../services/leaveCalculationService');

// Get all leave balances for user
router.get('/', authenticate, async (req, res) => {
  try {
    const year = req.query.year || new Date().getFullYear();
    
    const leaveTypes = ['vacation', 'annual', 'sick', 'maternity', 'manpower', 'special'];
    for (const leaveType of leaveTypes) {
      await LeaveBalance.findOneAndUpdate(
        { user_id: req.user._id, leave_type: leaveType, year },
        { $setOnInsert: { user_id: req.user._id, leave_type: leaveType, year, accrued_days: 0, used_days: 0, remaining_days: 0 } },
        { upsert: true, new: true }
      );
    }

    await leaveCalculationService.accrueLeave(req.user._id, year);

    const balances = await LeaveBalance.find({ user_id: req.user._id, year }).sort({ leave_type: 1 });

    res.json({
      balances,
      year: parseInt(year)
    });
  } catch (error) {
    console.error('Get leave balances error:', error);
    res.status(500).json({ message: 'Failed to fetch leave balances' });
  }
});

// Get specific leave balance
router.get('/:leaveType', authenticate, async (req, res) => {
  try {
    const { leaveType } = req.params;
    const year = req.query.year || new Date().getFullYear();

    const validTypes = ['vacation', 'annual', 'sick', 'maternity', 'manpower', 'special'];
    if (!validTypes.includes(leaveType)) {
      return res.status(400).json({ message: 'Invalid leave type' });
    }

    let balance = await LeaveBalance.findOne({
      user_id: req.user._id,
      leave_type: leaveType,
      year
    });

    if (!balance) {
      balance = await LeaveBalance.create({
        user_id: req.user._id,
        leave_type: leaveType,
        year,
        accrued_days: 0,
        used_days: 0,
        remaining_days: 0
      });

      if (leaveType === 'vacation') {
        const accrued = await leaveCalculationService.calculateVacationAccrual(req.user._id, year);
        balance.accrued_days = accrued;
        balance.remaining_days = accrued;
        await balance.save();
      } else if (leaveType === 'annual') {
        const accrued = await leaveCalculationService.calculateAnnualAccrual(req.user._id, year);
        balance.accrued_days = accrued;
        balance.remaining_days = accrued;
        await balance.save();
      }
    }

    res.json({ balance });
  } catch (error) {
    console.error('Get leave balance error:', error);
    res.status(500).json({ message: 'Failed to fetch leave balance' });
  }
});

module.exports = router;
