const { validationResult } = require('express-validator');
const Car = require('../models/Car');
const Booking = require('../models/Booking');

// Get all cars with filters and pagination
const getCars = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // FILTER BUILDING - FIXED
    const filter = {};

    if (req.query.category) filter.category = req.query.category;

    if (req.query.transmission) filter.transmission = req.query.transmission;

    if (req.query.fuelType) filter.fuelType = req.query.fuelType;

    if (req.query.location && req.query.location.trim() !== '') {
      filter.location = new RegExp(req.query.location.trim(), 'i');
    }

    if (typeof req.query.availability === 'string') {
      const val = req.query.availability.toLowerCase();
      if (val === 'true') filter.availability = true;
      else if (val === 'false') filter.availability = false;
    }

    if (req.query.minPrice || req.query.maxPrice) {
      filter.pricePerDay = {};
      if (req.query.minPrice && !isNaN(req.query.minPrice)) {
        filter.pricePerDay.$gte = parseFloat(req.query.minPrice);
      }
      if (req.query.maxPrice && !isNaN(req.query.maxPrice)) {
        filter.pricePerDay.$lte = parseFloat(req.query.maxPrice);
      }
      if (Object.keys(filter.pricePerDay).length === 0) {
        delete filter.pricePerDay;
      }
    }

    if (req.query.search && req.query.search.trim() !== '') {
      const searchRegex = new RegExp(req.query.search.trim(), 'i');
      filter.$or = [
        { make: searchRegex },
        { model: searchRegex },
        { description: searchRegex }
      ];
    }

    let sortOption = {};
    switch (req.query.sortBy) {
      case 'price_asc': sortOption = { pricePerDay: 1 }; break;
      case 'price_desc': sortOption = { pricePerDay: -1 }; break;
      case 'year_desc': sortOption = { year: -1 }; break;
      case 'name_asc': sortOption = { make: 1, model: 1 }; break;
      default: sortOption = { createdAt: -1 };
    }

    const cars = await Car.find(filter).sort(sortOption).skip(skip).limit(limit);
    const totalCars = await Car.countDocuments(filter);
    const totalPages = Math.ceil(totalCars / limit);

    res.json({
      message: 'Cars retrieved successfully',
      cars,
      pagination: {
        currentPage: page,
        totalPages,
        totalCars,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    console.error('Get cars error:', error.message, error.stack);
    res.status(500).json({ message: 'Server error retrieving cars', error: error.message });
  }
};

// Other existing controller methods (getCarById, createCar, updateCar, deleteCar, checkAvailability) remain unchanged, just export below

module.exports = {
  getCars,
  getCarById: async (req, res) => { /* ... your existing code ... */ },
  createCar: async (req, res) => { /* ... your existing code ... */ },
  updateCar: async (req, res) => { /* ... your existing code ... */ },
  deleteCar: async (req, res) => { /* ... your existing code ... */ },
  checkAvailability: async (req, res) => { /* ... your existing code ... */ },
};
