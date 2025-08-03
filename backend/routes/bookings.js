const express = require('express');
const { body } = require('express-validator');
const { protect, admin } = require('../middleware/auth');
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  getBooking,
  updateBookingStatus,
  cancelBooking
} = require('../controllers/bookingController'); // fixed names

const router = express.Router();

// Create booking
router.post('/', protect, [
  body('car').isMongoId().withMessage('Valid car ID is required'),
  body('startDate').isISO8601().withMessage('Valid start date is required'),
  body('endDate').isISO8601().withMessage('Valid end date is required'),
  body('paymentMethod').isIn(['credit_card', 'debit_card', 'paypal', 'cash']).withMessage('Valid payment method is required'),
  body('pickupLocation').trim().notEmpty().withMessage('Pickup location is required'),
  body('dropoffLocation').trim().notEmpty().withMessage('Dropoff location is required'),
  body('driverInfo.licenseNumber').trim().notEmpty().withMessage('Driver license number is required'),
  body('driverInfo.licenseExpiry').isISO8601().withMessage('Valid license expiry date is required')
], createBooking);

// Get user's bookings
router.get('/my-bookings', protect, getMyBookings);

// Get all bookings (admin)
router.get('/', protect, admin, getAllBookings);

// Get single booking
router.get('/:id', protect, getBooking);

// Update booking status
router.put('/:id/status', protect, admin, [
  body('status').isIn(['pending', 'confirmed', 'active', 'completed', 'cancelled']).withMessage('Valid status is required')
], updateBookingStatus);

// Cancel booking
router.put('/:id/cancel', protect, [
  body('cancellationReason').optional().trim().isLength({ max: 300 }).withMessage('Cancellation reason cannot exceed 300 characters')
], cancelBooking);

module.exports = router;
