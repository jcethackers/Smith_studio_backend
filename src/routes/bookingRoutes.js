const express = require('express');
const router = express.Router();
const { createBooking, getBookings } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

// Public route to create booking
router.post('/', createBooking);

// Protected route to view bookings (Admin only - requires login)
router.get('/', protect, getBookings);

module.exports = router;