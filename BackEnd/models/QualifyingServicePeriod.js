const mongoose = require('mongoose');

const qualifyingServicePeriodSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  start_date: {
    type: Date,
    required: true
  },
  end_date: {
    type: Date,
    default: null
  },
  exclusion_type: {
    type: String,
    enum: ['sick_leave_over_90', 'unpaid_leave_over_30', 'salary_suspension', 'manpower_development_over_1_year'],
    default: null
  },
  notes: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

qualifyingServicePeriodSchema.index({ user_id: 1 });

module.exports = mongoose.model('QualifyingServicePeriod', qualifyingServicePeriodSchema);
