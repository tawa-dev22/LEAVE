const Leave = require('../models/Leave');
const LeaveBalance = require('../models/LeaveBalance');
const QualifyingServicePeriod = require('../models/QualifyingServicePeriod');
const User = require('../models/User');

class LeaveCalculationService {
  /**
   * Calculate qualifying service for a user in years
   */
  async calculateQualifyingService(userId) {
    const user = await User.findById(userId);
    if (!user) return 0;

    const dateOfJoining = new Date(user.date_of_joining);
    const today = new Date();
    const totalDays = Math.floor((today - dateOfJoining) / (1000 * 60 * 60 * 24));

    const excludedDays = await this.getExcludedDays(userId);
    return (totalDays - excludedDays) / 365.25;
  }

  /**
   * Get total excluded days from qualifying service
   */
  async getExcludedDays(userId) {
    let excludedDays = 0;

    // Get exclusion periods
    const exclusions = await QualifyingServicePeriod.find({
      user_id: userId,
      exclusion_type: { $ne: null }
    });

    for (const exclusion of exclusions) {
      if (exclusion.end_date) {
        const start = new Date(exclusion.start_date);
        const end = new Date(exclusion.end_date);
        excludedDays += Math.floor((end - start) / (1000 * 60 * 60 * 24));
      }
    }

    // Calculate sick leave exclusions (>90 days per year)
    const sickLeaves = await Leave.aggregate([
      {
        $match: {
          user_id: userId,
          leave_type: 'sick',
          status: 'approved'
        }
      },
      {
        $group: {
          _id: { $year: '$start_date' },
          total_days: { $sum: '$days' }
        }
      }
    ]);

    for (const yearData of sickLeaves) {
      if (yearData.total_days > 90) {
        excludedDays += (yearData.total_days - 90);
      }
    }

    // Calculate manpower development leave exclusions (>1 year)
    const manpowerLeaves = await Leave.find({
      user_id: userId,
      leave_type: 'manpower',
      status: 'approved'
    });

    for (const leave of manpowerLeaves) {
      if (leave.days > 365) {
        excludedDays += (leave.days - 365);
      }
    }

    return excludedDays;
  }

  /**
   * Calculate vacation leave accrual
   */
  async calculateVacationAccrual(userId, year) {
    const user = await User.findById(userId);
    if (!user) return 0;

    const qualifyingService = await this.calculateQualifyingService(userId);
    const accrual = qualifyingService / 12;
    const maxAccrual = user.employee_type === 'teacher' ? 123 : 90;

    return Math.min(accrual, maxAccrual);
  }

  /**
   * Calculate annual leave accrual (12 days/year)
   */
  async calculateAnnualAccrual(userId, year) {
    return 12.0;
  }

  /**
   * Calculate working days excluding weekends and public holidays
   */
  calculateWorkingDays(startDate, endDate, leaveType = null) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    let days = 0;
    const current = new Date(start);

    while (current <= end) {
      const dayOfWeek = current.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      if (!isWeekend) {
        days++;
      } else if (leaveType === 'vacation') {
        days++;
      }

      current.setDate(current.getDate() + 1);
    }

    return Math.max(1, days);
  }

  /**
   * Check if user is eligible for leave type
   */
  async checkEligibility(userId, leaveType, days, startDate = null) {
    const errors = [];

    switch (leaveType) {
      case 'vacation':
        const user = await User.findById(userId);
        if (user && user.employee_type !== 'teacher' && days < 3) {
          errors.push('Vacation leave must be at least 3 days for non-teachers.');
        }
        break;

      case 'maternity':
        const qualifyingService = await this.calculateQualifyingService(userId);
        if (qualifyingService < 1) {
          errors.push('Maternity leave requires at least 1 year of qualifying service.');
        }

        if (startDate) {
          const start = new Date(startDate);
          const twoYearsAgo = new Date(start);
          twoYearsAgo.setMonth(twoYearsAgo.getMonth() - 24);

          const recentMaternity = await Leave.countDocuments({
            user_id: userId,
            leave_type: 'maternity',
            status: 'approved',
            start_date: { $gte: twoYearsAgo }
          });

          if (recentMaternity > 0) {
            errors.push('Maternity leave can only be taken once per 24 months.');
          }
        }
        break;

      case 'sick':
        const currentYear = new Date().getFullYear();
        const yearlySick = await Leave.aggregate([
          {
            $match: {
              user_id: userId,
              leave_type: 'sick',
              status: 'approved',
              $expr: { $eq: [{ $year: '$start_date' }, currentYear] }
            }
          },
          {
            $group: {
              _id: null,
              total: { $sum: '$days' }
            }
          }
        ]);

        const totalSickDays = yearlySick[0]?.total || 0;
        if (totalSickDays + days > 180) {
          errors.push('Sick leave exceeds yearly limit of 180 days (90 full pay + 90 half pay).');
        }
        break;

      case 'special':
        const yearlySpecial = await Leave.aggregate([
          {
            $match: {
              user_id: userId,
              leave_type: 'special',
              status: 'approved',
              $expr: { $eq: [{ $year: '$start_date' }, currentYear] }
            }
          },
          {
            $group: {
              _id: null,
              total: { $sum: '$days' }
            }
          }
        ]);

        const totalSpecialDays = yearlySpecial[0]?.total || 0;
        if (totalSpecialDays + days > 12) {
          errors.push('Special leave exceeds yearly limit of 12 days.');
        }
        break;
    }

    return errors;
  }

  /**
   * Check if leave request exceeds balance
   */
  async checkBalance(userId, leaveType, days, year = null) {
    const errors = [];

    if (!year) {
      year = new Date().getFullYear();
    }

    const balance = await LeaveBalance.findOne({
      user_id: userId,
      leave_type: leaveType,
      year
    });

    if (!balance) {
      errors.push(`No leave balance found for ${leaveType} leave.`);
      return errors;
    }

    if (balance.remaining_days < days) {
      errors.push(
        `Insufficient balance. Available: ${balance.remaining_days} days, Requested: ${days} days.`
      );
    }

    return errors;
  }

  /**
   * Check for overlapping leave requests
   */
  async checkOverlapping(userId, startDate, endDate, excludeLeaveId = null) {
    const query = {
      user_id: userId,
      status: { $ne: 'rejected' },
      $or: [
        { start_date: { $lte: endDate }, end_date: { $gte: startDate } }
      ]
    };

    if (excludeLeaveId) {
      query._id = { $ne: excludeLeaveId };
    }

    const overlapping = await Leave.findOne(query);
    return !!overlapping;
  }

  /**
   * Accrue leave for a user for a specific year
   */
  async accrueLeave(userId, year) {
    // Vacation leave accrual
    const vacationAccrual = await this.calculateVacationAccrual(userId, year);
    let vacationBalance = await LeaveBalance.findOneAndUpdate(
      { user_id: userId, leave_type: 'vacation', year },
      { $setOnInsert: { user_id: userId, leave_type: 'vacation', year, accrued_days: 0, used_days: 0, remaining_days: 0 } },
      { upsert: true, new: true }
    );
    vacationBalance.accrued_days = vacationAccrual;
    vacationBalance.remaining_days = vacationAccrual - vacationBalance.used_days;
    await vacationBalance.save();

    // Annual leave accrual
    const annualAccrual = await this.calculateAnnualAccrual(userId, year);
    let annualBalance = await LeaveBalance.findOneAndUpdate(
      { user_id: userId, leave_type: 'annual', year },
      { $setOnInsert: { user_id: userId, leave_type: 'annual', year, accrued_days: 0, used_days: 0, remaining_days: 0 } },
      { upsert: true, new: true }
    );
    annualBalance.accrued_days = annualAccrual;
    annualBalance.remaining_days = annualAccrual - annualBalance.used_days;
    await annualBalance.save();
  }

  /**
   * Deduct leave from balance when approved
   */
  async deductLeave(leave) {
    const year = new Date(leave.start_date).getFullYear();
    const balance = await LeaveBalance.findOne({
      user_id: leave.user_id,
      leave_type: leave.leave_type,
      year
    });

    if (balance) {
      balance.used_days += leave.days;
      balance.remaining_days = balance.accrued_days - balance.used_days;
      await balance.save();
    }
  }

  /**
   * Restore leave balance when leave is cancelled/rejected
   */
  async restoreLeave(leave) {
    if (leave.status !== 'approved') {
      return;
    }

    const year = new Date(leave.start_date).getFullYear();
    const balance = await LeaveBalance.findOne({
      user_id: leave.user_id,
      leave_type: leave.leave_type,
      year
    });

    if (balance) {
      balance.used_days = Math.max(0, balance.used_days - leave.days);
      balance.remaining_days = balance.accrued_days - balance.used_days;
      await balance.save();
    }
  }
}

module.exports = new LeaveCalculationService();
