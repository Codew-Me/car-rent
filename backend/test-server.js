// Quick test to check if server can start
const express = require('express');

// Test individual controller imports
try {
  console.log('Testing controller imports...');
  
  const carController = require('./controllers/carController');
  console.log('✅ Car controller imported successfully');
  console.log('Car controller exports:', Object.keys(carController));
  
  const authController = require('./controllers/authController');
  console.log('✅ Auth controller imported successfully');
  console.log('Auth controller exports:', Object.keys(authController));
  
  const bookingController = require('./controllers/bookingController');
  console.log('✅ Booking controller imported successfully');
  console.log('Booking controller exports:', Object.keys(bookingController));
  
  console.log('\nAll controllers imported successfully!');
  
} catch (error) {
  console.error('❌ Error importing controllers:', error.message);
  console.error('Stack:', error.stack);
}
