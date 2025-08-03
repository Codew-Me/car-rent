const express = require('express');

console.log('Testing route files...');

try {
  console.log('✓ Testing auth routes...');
  const authRoutes = require('./routes/auth');
  console.log('✓ Auth routes loaded successfully');

  console.log('✓ Testing car routes...');
  const carRoutes = require('./routes/cars');
  console.log('✓ Car routes loaded successfully');

  console.log('✓ Testing booking routes...');
  const bookingRoutes = require('./routes/bookings');
  console.log('✓ Booking routes loaded successfully');

  console.log('✓ Testing user routes...');
  const userRoutes = require('./routes/users');
  console.log('✓ User routes loaded successfully');

  console.log('🎉 All route files are valid!');
} catch (error) {
  console.error('❌ Error in route file:', error.message);
  console.error('Stack:', error.stack);
}
