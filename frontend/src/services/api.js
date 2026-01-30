// API service for backend communication
// In development, Vite proxy handles /api requests
// In production, use VITE_API_URL environment variable
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || data.error || 'Something went wrong');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// Auth API methods
export const authAPI = {
  // Login user
  login: async (email, password) => {
    return apiCall('/auth/login', {
      method: 'POST',
      body: { email, password },
    });
  },
  register: async ({ email, password }) => {
    // Register user
    return apiCall('/auth/register', {
      method: 'POST',
      body: { email, password },
    });
  },

  // Logout user
  logout: async () => {
    return apiCall('/auth/logout', {
      method: 'POST',
    });
  },
};

// User API methods
export const userAPI = {
  // Get all users
  getAllUsers: async () => {
    return apiCall('/users');
  },

  // Get user by ID
  getUserById: async (id) => {
    return apiCall(`/users/${id}`);
  },

  // Create a new user
  createUser: async (userData) => {
    return apiCall('/users', {
      method: 'POST',
      body: userData,
    });
  },

  // Update a user
  updateUser: async (id, userData) => {
    return apiCall(`/users/${id}`, {
      method: 'PUT',
      body: userData,
    });
  },

  // Delete a user
  deleteUser: async (id) => {
    return apiCall(`/users/${id}`, {
      method: 'DELETE',
    });
  },
};
