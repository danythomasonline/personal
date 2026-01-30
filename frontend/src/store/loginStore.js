import { create } from 'zustand';
import { authAPI } from '../services/api';

const useLoginStore = create((set, get) => ({
    // State
    user: null,
    token: null,
    loading: false,
    error: null,
    isAuthenticated: false,

    // Actions
    login: async (email, password) => {
        set({ loading: true, error: null });
        try {
            const response = await authAPI.login(email, password);
            set({
                user: response.user,
                token: response.token,
                isAuthenticated: true,
                loading: false,
                error: null,
            });

            // Store token in localStorage
            if (response.token) {
                localStorage.setItem('token', response.token);
                localStorage.setItem('user', JSON.stringify(response.user));
            }

            return response;
        } catch (error) {
            set({
                error: error.message,
                loading: false,
                isAuthenticated: false,
            });
            throw error;
        }
    },

    register: async ({ email, password }) => {
        try {
            const response = await authAPI.register({ email, password });
            return response;
        } catch (error) {
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({
            user: null,
            token: null,
            isAuthenticated: false,
            error: null,
        });
    },

    // Initialize from localStorage
    initializeAuth: () => {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');

        if (token && userStr) {
            try {
                const user = JSON.parse(userStr);
                set({
                    user,
                    token,
                    isAuthenticated: true,
                });
            } catch (error) {
                console.error('Error parsing user from localStorage:', error);
                get().logout();
            }
        }
    },

    clearError: () => {
        set({ error: null });
    },
}));

export default useLoginStore;
