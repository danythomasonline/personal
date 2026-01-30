// User service - Business logic layer
import User from '../models/User.js';

// Get all users
export const getAllUsers = async () => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    // Convert MongoDB _id to id for frontend compatibility
    return users.map(user => ({
      id: user._id.toString(),
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      website: user.website,
      address: user.address,
      company: user.company
    }));
  } catch (error) {
    throw new Error(`Failed to fetch users: ${error.message}`);
  }
};

// Get user by ID
export const getUserById = async (id) => {
  try {
    const user = await User.findById(id);

    if (!user) {
      return null;
    }

    // Convert MongoDB _id to id for frontend compatibility
    return {
      id: user._id.toString(),
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      website: user.website,
      address: user.address,
      company: user.company
    };
  } catch (error) {
    throw new Error(`Failed to fetch user: ${error.message}`);
  }
};

// Create a new user
export const createUser = async (name, username, email, phone, website, company, city, street, zipcode) => {
  try {
    if (!name || !username || !email) {
      throw new Error('Name, username, and email are required');
    }

    // Handle company - can be string or object
    const companyData = typeof company === 'string'
      ? { name: company }
      : company || { name: '' };

    const newUser = new User({
      name,
      username,
      email,
      phone: phone || '',
      website: website || '',
      address: {
        street,
        city,
        zipcode
      },
      company: companyData
    });

    const savedUser = await newUser.save();
    // Convert MongoDB _id to id for frontend compatibility
    return {
      id: savedUser._id.toString(),
      name: savedUser.name,
      username: savedUser.username,
      email: savedUser.email,
      phone: savedUser.phone,
      website: savedUser.website,
      address: {
        street: savedUser.address.street,
        city: savedUser.address.city,
        zipcode: savedUser.address.zipcode
      },
      company: savedUser.company
    };
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error
      const field = Object.keys(error.keyPattern)[0];
      throw new Error(`${field} already exists`);
    }
    throw new Error(`Failed to create user: ${error.message}`);
  }
};

// Update a user
export const updateUser = async (id, name, username, email, phone, website, company, city, street, zipcode) => {
  try {
    const { name, username, email, phone, website, company, city, street, zipcode } = userData;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: { name, username, email, phone, website, company, city, street, zipcode } },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      throw new Error('User not found');
    }

    // Convert MongoDB _id to id for frontend compatibility
    return {
      id: updatedUser._id.toString(),
      name: updatedUser.name,
      username: updatedUser.username,
      email: updatedUser.email,
      phone: updatedUser.phone,
      website: updatedUser.website,
      address: {
        street: updatedUser.address.street,
        city: updatedUser.address.city,
        zipcode: updatedUser.address.zipcode
      },
      company: updatedUser.company
    };
  } catch (error) {
    if (error.message === 'User not found') {
      throw error;
    }
    throw new Error(`Failed to update user: ${error.message}`);
  }
};

// Delete a user
export const deleteUser = async (id) => {
  try {
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      throw new Error('User not found');
    }

    return { message: 'User deleted successfully' };
  } catch (error) {
    if (error.message === 'User not found') {
      throw error;
    }
    throw new Error(`Failed to delete user: ${error.message}`);
  }
};

// Register a new user
export const registerUser = async (email, password) => {
  try {
    const newUser = new User({ email, password });
    await newUser.save();
    return newUser;
  } catch (error) {
    if (error.code === 11000) {
      throw new Error('Email already exists');
    }
    throw new Error(`Failed to register user: ${error.message}`);
  }
};