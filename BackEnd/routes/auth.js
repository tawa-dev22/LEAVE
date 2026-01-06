const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { authenticate } = require('../middleware/auth');

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// Login
router.post('/login', [
  body('ecnumber').notEmpty().withMessage('EC Number is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { ecnumber, password } = req.body;

    const user = await User.findOne({ employee_id: ecnumber });

    if (!user) {
      return res.status(401).json({ message: 'Invalid EC Number or Password' });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid EC Number or Password' });
    }

    if (user.status !== 'active') {
      return res.status(401).json({ message: 'Your account is inactive' });
    }

    const token = generateToken(user._id);

    res.json({
      user: {
        id: user._id,
        name: user.name,
        employeeID: user.employee_id,
        department: user.department,
        role: user.role,
        email: user.email,
        employee_type: user.employee_type
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
});

// Register
router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('employee_id').notEmpty().withMessage('Employee ID is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('password_confirmation').custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error('Password confirmation does not match');
    }
    return true;
  }),
  body('department').notEmpty().withMessage('Department is required'),
  body('employee_type').isIn(['teacher', 'other']).withMessage('Invalid employee type'),
  body('date_of_joining').isISO8601().withMessage('Valid date is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      employee_id,
      email,
      password,
      department,
      employee_type,
      date_of_joining,
      phone
    } = req.body;

    // Check if employee ID already exists
    const existingEmployee = await User.findOne({ employee_id });
    if (existingEmployee) {
      return res.status(400).json({ message: 'Employee ID already exists' });
    }

    // Check if email already exists
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const user = await User.create({
      name,
      employee_id,
      email,
      password,
      department,
      employee_type,
      date_of_joining,
      phone,
      role: 'Employee',
      status: 'active'
    });

    const token = generateToken(user._id);

    res.status(201).json({
      message: 'Account created successfully',
      user: {
        id: user._id,
        name: user.name,
        employeeID: user.employee_id,
        department: user.department,
        role: user.role,
        email: user.email,
        employee_type: user.employee_type
      },
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Employee ID or Email already exists' });
    }
    res.status(500).json({ message: 'Registration failed' });
  }
});

// Get current user
router.get('/me', authenticate, async (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      employeeID: req.user.employee_id,
      department: req.user.department,
      role: req.user.role,
      email: req.user.email,
      employee_type: req.user.employee_type
    }
  });
});

// Logout
router.post('/logout', authenticate, (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;
