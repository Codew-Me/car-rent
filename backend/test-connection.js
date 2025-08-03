const mongoose = require('mongoose');
require('dotenv').config();

async function testDbConnection() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected successfully');
    
    // Test model imports
    const Car = require('./models/Car');
    const User = require('./models/User');
    const Booking = require('./models/Booking');
    console.log('✅ Models imported successfully');
    
    mongoose.disconnect();
    console.log('✅ Test completed successfully');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testDbConnection();
