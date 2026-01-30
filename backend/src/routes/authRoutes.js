import express from 'express';
import { registerUser, updateUser } from '../controllers/userController.js';
import { login } from '../controllers/authController.js';

const router = express.Router();

// POST /api/auth/login - Login user with email and password
router.post('/login', login);

// POST /api/auth/register - Register new user with password
router.post('/register', registerUser);


// POST /api/auth/update - Update user
router.post('/update', updateUser);

export default router;
