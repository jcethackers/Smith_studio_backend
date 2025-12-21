require('dotenv').config(); // <--- 1. MOVED TO THE TOP

const express = require('express');
const cors = require('cors');
// const dotenv = require('dotenv'); // You don't need this line anymore if you use the require above
const connectDB = require('./src/config/db');
const bookingRoutes = require('./src/routes/bookingRoutes');
const authRoutes = require('./src/routes/authRoutes');
const { errorHandler } = require('./src/middleware/errorMiddleware');

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json()); 

// Routes
app.use('/api/bookings', bookingRoutes);
app.use('/api/auth', authRoutes);

// Error Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});