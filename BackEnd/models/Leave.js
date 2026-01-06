const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  leave_type: {
    type: String,
    enum: ['vacation', 'annual', 'sick', 'maternity', 'manpower', 'special'],
    required: true
  },
  start_date: {
    type: Date,
    required: true
  },
  end_date: {
    type: Date,
    required: true
  },
  days: {
    type: Number,
    required: true,
    min: 1
  },
  reason: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  supervisor_remarks: {
    type: String,
    default: null
  },
  approved_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  approved_at: {
    type: Date,
    default: null
  },
  attachment: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

// Indexes for better query performance
leaveSchema.index({ user_id: 1, status: 1 });
leaveSchema.index({ start_date: 1, end_date: 1 });
leaveSchema.index({ status: 1 });

// Virtual for approver name (populated)
leaveSchema.virtual('approver', {
  ref: 'User',
  localField: 'approved_by',
  foreignField: '_id',
  justOne: true
});

module.exports = mongoose.model('Leave', leaveSchema);
