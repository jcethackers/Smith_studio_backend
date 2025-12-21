const Booking = require('../models/Booking');
//const { sendBookingEmails } = require('../utils/emailService');

// @desc    Create a new booking
// @route   POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const { service, date, location, name, email, phone, details } = req.body;

    // 1. Create entry in Database
    const booking = await Booking.create({
      service,
      date,
      location,
      name,
      email,
      phone,
      details
    });

    // 2. Send Emails (Admin + User)
    // We don't await this so the frontend gets a fast response
  // sendBookingEmails(booking);

    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all bookings (For Admin Dashboard)
// @route   GET /api/bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getBookings };