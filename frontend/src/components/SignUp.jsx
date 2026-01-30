import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useLoginStore from '../store/loginStore';
import './SignUp.css';

const SignUp = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [localError, setLocalError] = useState('');

    const { register, loading, error, isAuthenticated } = useLoginStore();
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect if already authenticated
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const validateForm = () => {

        if (!formData.email.trim()) {
            setLocalError('Email is required');
            return false;
        }

        if (!formData.email.includes('@')) {
            setLocalError('Please enter a valid email address');
            return false;
        }

        if (!formData.password) {
            setLocalError('Password is required');
            return false;
        }

        if (formData.password.length < 6) {
            setLocalError('Password must be at least 6 characters');
            return false;
        }

        if (formData.password !== formData.confirmPassword) {
            setLocalError('Passwords do not match');
            return false;
        }

        return true;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setLocalError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLocalError('');

        if (!validateForm()) {
            return;
        }

        try {
            const { confirmPassword, ...userData } = formData;
            await register(userData);
            // Navigation will happen via useEffect when isAuthenticated changes
        } catch (err) {
            // Error is handled by the store
            console.error('Registration failed:', err);
        }
    };

    const displayError = localError || error;

    return (
        <div className="signup-container">
            <div className="signup-card">
                <h1 className="signup-title">Sign Up</h1>
                <p className="signup-subtitle">Create your account to get started</p>

                <form onSubmit={handleSubmit} className="signup-form">
                    {displayError && (
                        <div className="error-message" role="alert">
                            {displayError}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="email" className="form-label">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="form-input"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleInputChange}
                            disabled={loading}
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className="form-label">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="form-input"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleInputChange}
                            disabled={loading}
                            autoComplete="new-password"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword" className="form-label">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            className="form-input"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            disabled={loading}
                            autoComplete="new-password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="signup-button"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>

                    <div className="form-footer">
                        <p>
                            Already have an account?{' '}
                            <Link to="/login" className="link-text">
                                Login
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SignUp;
