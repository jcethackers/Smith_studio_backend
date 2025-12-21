const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  service: { type: String, required: true },
  date: { type: String, required: true }, // Keeping as String to match 'YYYY-MM-DD' from frontend
  location: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  details: { type: String },
  status: { type: String, default: 'Pending' } // Pending, Confirmed, Completed
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);