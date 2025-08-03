require('dotenv').config();
const mongoose = require('mongoose');

console.log('Testing MongoDB connection...');
console.log('MongoDB URI:', process.env.MONGODB_URI);

// Test MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/car-rental')
.then(() => {
  console.log('✅ MongoDB connected successfully');
  
  // Test Car model
  const Car = require('./models/Car');
  console.log('✅ Car model loaded successfully');
  
  // Test getting cars
  Car.find().limit(1)
    .then(cars => {
      console.log('✅ Car query successful, found', cars.length, 'cars');
      console.log('Sample car:', cars[0] ? cars[0].make + ' ' + cars[0].model : 'No cars found');
      process.exit(0);
    })
    .catch(err => {
      console.error('❌ Car query failed:', err.message);
      process.exit(1);
    });
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  process.exit(1);
});
