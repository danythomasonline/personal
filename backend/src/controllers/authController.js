import * as authService from '../services/authService.js';

// Login user
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        error: {
          message: 'Email and password are required',
        },
      });
    }
    const result = await authService.loginUser(email, password);
    res.json(result);
  } catch (error) {
    if (error.message.includes('Invalid')) {
      return res.status(401).json({
        error: {
          message: error.message,
        },
      });
    }
    next(error);
  }
};

// Register new user
export const register = async (req, res, next) => {
  try {
    const { email, password, confirmPassword } = req.body;
    const result = await authService.registerUser(email, password, confirmPassword);
    res.status(201).json(result);
  } catch (error) {
    if (error.message.includes('already exists') || error.message.includes('required')) {
      return res.status(400).json({
        error: {
          message: error.message,
        },
      });
    }
    next(error);
  }
};
