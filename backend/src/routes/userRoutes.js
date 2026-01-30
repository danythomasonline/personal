import express from 'express';
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/userController.js';

const router = express.Router();

// User Management Routes (without password handling)
// Note: User registration with password should use POST /api/auth/register

// GET /api/users - Get all users
router.get('/', getUsers);

// GET /api/users/:id - Get user by ID
router.get('/:id', getUserById);

// POST /api/users - Create a new user (without password - for admin/user management)
// Password cannot be set through this endpoint. Use POST /api/auth/register for user registration.
router.post('/', createUser);

// PUT /api/users/:id - Update a user (password updates not allowed here)
router.put('/:id', updateUser);

// DELETE /api/users/:id - Delete a user
router.delete('/:id', deleteUser);

export default router;
