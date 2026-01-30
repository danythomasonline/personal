import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';
import { errorHandler, notFound } from './middlewares/errorHandler.js';
import { logger } from './middlewares/logger.js';
import { connectDB } from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import { registerUser, updateUser } from './controllers/userController.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Routes
app.use('/api/users', userRoutes);
app.use('/api/users/register', registerUser);
app.use('/api/users/update', updateUser);
app.use('/api/auth', authRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// 404 handler
app.use(notFound);

// Error handling middleware
app.use(errorHandler);

export default app;
