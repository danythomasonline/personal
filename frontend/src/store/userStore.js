import { create } from 'zustand';
import { userAPI } from '../services/api';

const useUserStore = create((set, get) => ({
  // State
  users: [],
  loading: false,
  error: null,
  searchTerm: '',

  // Actions
  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const users = await userAPI.getAllUsers();
      set({ users, loading: false, error: null });
    } catch (error) {
      set({ error: error.message, loading: false });
      console.error('Error fetching users:', error);
    }
  },

  createUser: async (userData) => {
    set({ loading: true, error: null });
    try {
      const newUser = await userAPI.createUser(userData);
      set((state) => ({
        users: [...state.users, newUser],
        loading: false,
        error: null,
      }));
      return newUser;
    } catch (error) {
      set({ error: error.message, loading: false });
      console.error('Error creating user:', error);
      throw error;
    }
  },

  updateUser: async (id, userData) => {
    set({ loading: true, error: null });
    try {
      const updatedUser = await userAPI.updateUser(id, userData);
      set((state) => ({
        users: state.users.map((user) =>
          user.id === parseInt(id) ? updatedUser : user
        ),
        loading: false,
        error: null,
      }));
      return updatedUser;
    } catch (error) {
      set({ error: error.message, loading: false });
      console.error('Error updating user:', error);
      throw error;
    }
  },

  deleteUser: async (id) => {
    set({ loading: true, error: null });
    try {
      await userAPI.deleteUser(id);
      set((state) => ({
        users: state.users.filter((user) => user.id !== parseInt(id)),
        loading: false,
        error: null,
      }));
    } catch (error) {
      set({ error: error.message, loading: false });
      console.error('Error deleting user:', error);
      throw error;
    }
  },

  setSearchTerm: (term) => {
    set({ searchTerm: term });
  },

  // Computed values
  getFilteredUsers: () => {
    const { users, searchTerm } = get();
    if (!searchTerm) return users;

    const lowerSearchTerm = searchTerm.toLowerCase();
    return users.filter(
      (user) =>
        user.name?.toLowerCase().includes(lowerSearchTerm) ||
        user.email?.toLowerCase().includes(lowerSearchTerm) ||
        user.username?.toLowerCase().includes(lowerSearchTerm)
    );
  },
}));

export default useUserStore;
