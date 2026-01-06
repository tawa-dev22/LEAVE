const mongoose = require('mongoose');

const publicHolidaySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
  year: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

publicHolidaySchema.index({ date: 1, year: 1 }, { unique: true });
publicHolidaySchema.index({ year: 1 });

module.exports = mongoose.model('PublicHoliday', publicHolidaySchema);
