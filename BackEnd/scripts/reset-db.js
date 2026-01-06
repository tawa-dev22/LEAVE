const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/database');

dotenv.config();

async function resetDatabase() {
  console.log('🧹 Resetting database to empty state...\n');

  try {
    const conn = await connectDB();

    const db = conn.connection.db;
    const collections = await db.collections();

    for (const collection of collections) {
      console.log(` - Dropping collection: ${collection.collectionName}`);
      await collection.drop();
    }

    console.log('\n✅ Database cleared. No records remain.');
    console.log('👉 Next: reseed initial users/holidays with: npm run seed');
    process.exit(0);
  } catch (error) {
    if (error.message?.includes('ns not found')) {
      // Ignore missing collection errors
      console.log('No collections to drop; database already empty.');
      process.exit(0);
    }
    console.error('❌ Reset error:', error);
    process.exit(1);
  }
}

resetDatabase();
