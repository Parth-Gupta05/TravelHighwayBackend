import dotenv from 'dotenv';
// Configure environment variables
dotenv.config();

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import { databaseConnect } from './mongodb/dbConnect.js';

// Import routes
import userRoutes from './routes/user.route.js';
import bookingRoutes from './routes/booking.route.js';
import experienceRoutes from './routes/experience.route.js';
import promoRoutes from './routes/promo.route.js';


const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
databaseConnect();
import { User } from './models/user.model.js';
import { Booking } from './models/booking.model.js';
import { Experience } from './models/experiences.model.js';
import { Promocode } from './models/promocode.model.js';

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use(cookieParser());

// Mount routes
app.use('/user', userRoutes);
app.use('/booking', bookingRoutes);
app.use('/experiences', experienceRoutes);
app.use('/promocode', promoRoutes);

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Frontend URL: ${process.env.FRONTEND_URL }`);
});
