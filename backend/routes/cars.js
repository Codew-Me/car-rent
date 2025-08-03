const express = require('express');
const { body, validationResult, query } = require('express-validator');
const { protect, admin } = require('../middleware/auth');
const {
  getCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  checkAvailability
} = require('../controllers/carController');

const router = express.Router();

// @desc    Get all cars with filters and pagination
// @route   GET /api/cars
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  query('minPrice').optional().isFloat({ min: 0 }).withMessage('Min price must be non-negative'),
  query('maxPrice').optional().isFloat({ min: 0 }).withMessage('Max price must be non-negative')
], getCars);

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
router.get('/:id', getCarById);

// @desc    Check car availability for specific dates
// @route   POST /api/cars/:id/availability
// @access  Public
router.post('/:id/availability', [
  body('startDate').isISO8601().withMessage('Start date must be a valid date'),
  body('endDate').isISO8601().withMessage('End date must be a valid date')
], checkAvailability);

// @desc    Create new car (Admin only)
// @route   POST /api/cars
// @access  Private/Admin
router.post('/', protect, admin, [
  body('make').trim().notEmpty().withMessage('Make is required'),
  body('model').trim().notEmpty().withMessage('Model is required'),
  body('year').isInt({ min: 1900, max: new Date().getFullYear() + 1 }).withMessage('Valid year is required'),
  body('category').isIn(['Economy', 'Compact', 'Mid-size', 'Full-size', 'Premium', 'Luxury', 'SUV', 'Van']).withMessage('Valid category is required'),
  body('transmission').isIn(['Manual', 'Automatic']).withMessage('Valid transmission is required'),
  body('fuelType').isIn(['Petrol', 'Diesel', 'Electric', 'Hybrid']).withMessage('Valid fuel type is required'),
  body('seats').isInt({ min: 2, max: 12 }).withMessage('Seats must be between 2 and 12'),
  body('pricePerDay').isFloat({ min: 0 }).withMessage('Price per day must be non-negative'),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('licensePlate').trim().notEmpty().withMessage('License plate is required')
], createCar);

// @desc    Update car (Admin only)
// @route   PUT /api/cars/:id
// @access  Private/Admin
router.put('/:id', protect, admin, updateCar);

// @desc    Delete car (Admin only)
// @route   DELETE /api/cars/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, deleteCar);

module.exports = router;
