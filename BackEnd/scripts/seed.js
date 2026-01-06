const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/database');
const User = require('../models/User');
const PublicHoliday = require('../models/PublicHoliday');

dotenv.config();

async function seedDatabase() {
  console.log('🌱 Seeding database...\n');

  try {
    await connectDB();

    // Create Admin user
    const adminUser = await User.findOneAndUpdate(
      { employee_id: 'admin' },
      {
        name: 'Admin User',
        employee_id: 'admin',
        employee_type: 'other',
        date_of_joining: new Date(Date.now() - 5 * 365 * 24 * 60 * 60 * 1000),
        department: 'Administration',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'Admin',
        status: 'active'
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    console.log('✅ Admin user created (EC: admin, Password: admin123)');

    // Create Supervisor user
    const supervisorUser = await User.findOneAndUpdate(
      { employee_id: 'supervisor' },
      {
        name: 'Jane Smith',
        employee_id: 'supervisor',
        employee_type: 'other',
        date_of_joining: new Date(Date.now() - 3 * 365 * 24 * 60 * 60 * 1000),
        department: 'HR',
        email: 'jane.smith@example.com',
        password: 'supervisor123',
        role: 'Supervisor',
        status: 'active'
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    console.log('✅ Supervisor user created (EC: supervisor, Password: supervisor123)');

    // Create SuperAdmin
    const superAdmin = await User.findOneAndUpdate(
      { employee_id: 'superadmin' },
      {
        name: 'Super Admin',
        employee_id: 'superadmin',
        employee_type: 'other',
        date_of_joining: new Date(Date.now() - 7 * 365 * 24 * 60 * 60 * 1000),
        department: 'Executive',
        email: 'superadmin@example.com',
        password: 'superadmin123',
        role: 'SuperAdmin',
        status: 'active'
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    console.log('✅ SuperAdmin created (EC: superadmin, Password: superadmin123)');

    // Create public holidays for 2024
    const holidays = [
      { name: 'New Year\'s Day', date: new Date('2024-01-01'), year: 2024 },
      { name: 'Independence Day', date: new Date('2024-04-18'), year: 2024 },
      { name: 'Workers\' Day', date: new Date('2024-05-01'), year: 2024 },
      { name: 'Christmas Day', date: new Date('2024-12-25'), year: 2024 }
    ];

    for (const holiday of holidays) {
      await PublicHoliday.findOneAndUpdate(
        { date: holiday.date, year: holiday.year },
        holiday,
        { upsert: true }
      );
    }
    console.log('✅ Public holidays created');

    console.log('\n✅ Database seeding completed!');
    console.log('\n📝 Login Credentials:');
    console.log('   Admin: EC: admin, Password: admin123');
    console.log('   Supervisor: EC: supervisor, Password: supervisor123');
    console.log('   SuperAdmin: EC: superadmin, Password: superadmin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
