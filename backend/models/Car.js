const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  make: {
    type: String,
    required: [true, 'Please provide car make'],
    trim: true
  },
  model: {
    type: String,
    required: [true, 'Please provide car model'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'Please provide car year'],
    min: [1900, 'Year must be after 1900'],
    max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
  },
  category: {
    type: String,
    required: [true, 'Please provide car category'],
    enum: ['Economy', 'Compact', 'Mid-size', 'Full-size', 'Premium', 'Luxury', 'SUV', 'Van']
  },
  transmission: {
    type: String,
    required: [true, 'Please specify transmission type'],
    enum: ['Manual', 'Automatic']
  },
  fuelType: {
    type: String,
    required: [true, 'Please specify fuel type'],
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid']
  },
  seats: {
    type: Number,
    required: [true, 'Please specify number of seats'],
    min: [2, 'Car must have at least 2 seats'],
    max: [12, 'Car cannot have more than 12 seats']
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Please provide price per day'],
    min: [0, 'Price cannot be negative']
  },
  availability: {
    type: Boolean,
    default: true
  },
  images: [{
    type: String // URLs to car images
  }],
  features: [{
    type: String // Air conditioning, GPS, etc.
  }],
  description: {
    type: String,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  location: {
    type: String,
    required: [true, 'Please provide car location']
  },
  licensePlate: {
    type: String,
    required: [true, 'Please provide license plate'],
    unique: true,
    uppercase: true
  },
  mileage: {
    type: Number,
    min: [0, 'Mileage cannot be negative']
  },
  condition: {
    type: String,
    enum: ['Excellent', 'Good', 'Fair', 'Poor'],
    default: 'Good'
  },
  insurance: {
    provider: String,
    policyNumber: String,
    expiryDate: Date
  },
  maintenance: {
    lastService: Date,
    nextService: Date
  }
}, {
  timestamps: true
});

// Index for search optimization
carSchema.index({ make: 1, model: 1, category: 1, location: 1 });
carSchema.index({ pricePerDay: 1 });
carSchema.index({ availability: 1 });

module.exports = mongoose.model('Car', carSchema);
