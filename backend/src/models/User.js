import mongoose from 'mongoose';

// User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: false,
    trim: true,
    default: ''
  },
  username: {
    type: String,
    required: false,
    trim: true,
    unique: true,
    sparse: true // Allows multiple null/empty values while maintaining uniqueness for non-empty values
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    unique: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address']
  },
  password: {
    type: String,
    minlength: [6, 'Password must be at least 6 characters long'],
    select: false // Don't include password in queries by default
  },
  phone: {
    type: String,
    default: '',
    trim: true
  },
  website: {
    type: String,
    default: '',
    trim: true
  },
  address: {
    street: {
      type: String,
      default: '',
      trim: true
    },
    city: {
      type: String,
      default: '',
      trim: true
    },
    zipcode: {
      type: String,
      default: '',
      trim: true
    }
  },
  company: {
    name: {
      type: String,
      default: '',
      trim: true
    }
  }
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

// Create User model
const User = mongoose.model('User', userSchema);

export default User;
