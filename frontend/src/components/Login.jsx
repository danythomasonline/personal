import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useLoginStore from '../store/loginStore';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [localError, setLocalError] = useState('');

    const { login, loading, error, isAuthenticated } = useLoginStore();
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect if already authenticated
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const validateForm = () => {
        if (!email.trim()) {
            setLocalError('Email is required');
            return false;
        }

        if (!email.includes('@')) {
            setLocalError('Please enter a valid email address');
            return false;
        }

        if (!password) {
            setLocalError('Password is required');
            return false;
        }

        if (password.length < 6) {
            setLocalError('Password must be at least 6 characters');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLocalError('');

        if (!validateForm()) {
            return;
        }

        try {
            await login(email, password);
            // Navigation will happen via useEffect when isAuthenticated changes
        } catch (err) {
            // Error is handled by the store
            console.error('Login failed:', err);
        }
    };

    const displayError = localError || error;

    return (
        <div className="login-container">
            <div className="login-card">
                <h1 className="login-title">Login</h1>
                <p className="login-subtitle">Enter your credentials to access your account</p>

                <form onSubmit={handleSubmit} className="login-form">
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
                            className="form-input"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setLocalError('');
                            }}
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
                            className="form-input"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setLocalError('');
                            }}
                            disabled={loading}
                            autoComplete="current-password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                    <div className="form-footer">
                        <p>
                            Don't have an account?{' '}
                            <Link to="/signup" className="link-text">
                                Sign Up
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
