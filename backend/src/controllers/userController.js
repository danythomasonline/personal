import * as userService from '../services/userService.js';

// Get all users
export const getUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// Get user by ID
export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// Create a new user
export const createUser = async (req, res, next) => {
  try {
    const { name, username, email, phone, website, company, city, street, zipcode } = req.body;
    const newUser = await userService.createUser(name, username, email, phone, website, company, city, street, zipcode);
    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
};

// Register a new user
export const registerUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const newUser = await userService.registerUser(email, password);
    res.status(201).json(newUser);
  } catch (error) {
    if (error.message.includes('already exists')) {
      return res.status(400).json({
        error: {
          message: error.message,
        },
      });
    }
    next(error);
  }
};


// Update a user
export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, username, email, phone, website, company, city, street, zipcode } = req.body;
    const updatedUser = await userService.updateUser(id, name, username, email, phone, website, company, city, street, zipcode);
    res.json(updatedUser);
  } catch (error) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
};

// Delete a user
export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await userService.deleteUser(id);
    res.json(result);
  } catch (error) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ error: error.message });
    }
    next(error);
  }
};
