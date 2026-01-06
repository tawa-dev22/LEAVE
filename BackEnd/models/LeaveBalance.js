const mongoose = require('mongoose');

const leaveBalanceSchema = new mongoose.Schema({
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
  accrued_days: {
    type: Number,
    default: 0,
    min: 0
  },
  used_days: {
    type: Number,
    default: 0,
    min: 0
  },
  remaining_days: {
    type: Number,
    default: 0,
    min: 0
  },
  year: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

// Unique constraint: one balance per user, leave type, and year
leaveBalanceSchema.index({ user_id: 1, leave_type: 1, year: 1 }, { unique: true });
leaveBalanceSchema.index({ user_id: 1, year: 1 });

// Method to update remaining days
leaveBalanceSchema.methods.updateRemaining = function() {
  this.remaining_days = this.accrued_days - this.used_days;
  return this.save();
};

module.exports = mongoose.model('LeaveBalance', leaveBalanceSchema);
