// Auth service - Business logic layer for authentication
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'your-secret-key-change-in-production', {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// Login user
// Only users registered through /api/auth/register can login (they have passwords)
export const loginUser = async (email, password) => {
  try {
    // Find user by email and include password field
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Check if user has a password (was registered through auth endpoint)
    if (!user.password) {
      throw new Error('This account cannot be logged in. Please register first.');
    }

    // Check if password matches
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }
    // Generate token
    const token = generateToken(user._id);

    // Convert MongoDB _id to id for frontend compatibility
    const userData = {
      id: user._id.toString(),
      email: user.email
    };

    return {
      user: userData,
      token,
    };
  } catch (error) {
    throw new Error(error.message || 'Login failed');
  }
};

// Register new user
export const registerUser = async (email, password, confirmPassword) => {
  try {
    // Validate required fields
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // Validate password confirmation
    if (password !== confirmPassword) {
      throw new Error('Passwords do not match');
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error('Email already exists');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      email,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();

    // Generate token
    const token = generateToken(savedUser._id);

    // Convert MongoDB _id to id for frontend compatibility
    return {
      user: {
        id: savedUser._id.toString(),
        email: savedUser.email
      },
      token,
    };
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error
      const field = Object.keys(error.keyPattern)[0];
      throw new Error(`${field} already exists`);
    }
    throw new Error(error.message || 'Registration failed');
  }
};
