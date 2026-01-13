import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import loginBg from '../assets/login_background.png';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login, user } = useAuth();


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login({ email, password }); // Call the login function from context

            // After successful login, the user state in context should be updated
            // We need to ensure 'user' is updated before this check, or re-fetch it.
            // Assuming 'login' function updates the context's 'user' state.
            if (user?.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/');
            }
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Image */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="hidden lg:block lg:w-1/2 relative overflow-hidden"
            >
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${loginBg})`
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-purple-600/30" />
                <div className="absolute inset-0 flex items-center justify-center p-12">
                    <div className="text-white text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-5xl font-bold mb-6"
                        >
                            Welcome Back!
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl text-white/90"
                        >
                            Continue your journey to discover amazing destinations
                        </motion.p>
                    </div>
                </div>
            </motion.div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8" style={{ background: 'var(--bg-primary)' }}>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md"
                >
                    {/* Logo/Brand */}
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold mb-2">TripPlanner</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Sign in to your account</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600"
                        >
                            <div className="flex items-center gap-2">
                                <span>⚠️</span>
                                <span>{error}</span>
                            </div>
                        </motion.div>
                    )}

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email Field */}
                        <div>
                            <label className="block mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                                Email Address
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-xl">
                                    📧
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="input-field pl-12"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className="block mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-xl">
                                    🔒
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="input-field pl-12"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {/* Remember & Forgot */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded" />
                                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                    Remember me
                                </span>
                            </label>
                            <Link
                                to="/forgot-password"
                                className="text-sm font-medium hover:underline"
                                style={{ color: 'var(--accent-primary)' }}
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <div className="flex items-center justify-center gap-2">
                                    <div className="loading-spinner w-5 h-5 border-2" />
                                    <span>Signing in...</span>
                                </div>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-8 flex items-center gap-4">
                        <div className="flex-1 h-px" style={{ background: 'var(--border-primary)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-tertiary)' }}>OR</span>
                        <div className="flex-1 h-px" style={{ background: 'var(--border-primary)' }} />
                    </div>

                    {/* Social Login (Placeholder) */}
                    <div className="space-y-3">
                        <button className="w-full btn-secondary py-3 rounded-xl flex items-center justify-center gap-3">
                            <span className="text-xl">🔵</span>
                            <span>Continue with Google</span>
                        </button>
                        <button className="w-full btn-secondary py-3 rounded-xl flex items-center justify-center gap-3">
                            <span className="text-xl">📘</span>
                            <span>Continue with Facebook</span>
                        </button>
                    </div>

                    {/* Sign Up Link */}
                    <div className="mt-8 text-center">
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Don't have an account?{' '}
                            <Link
                                to="/register"
                                className="font-semibold hover:underline"
                                style={{ color: 'var(--accent-primary)' }}
                            >
                                Sign up for free
                            </Link>
                        </p>
                    </div>

                    {/* Admin Login Hint */}
                    <div className="mt-6 p-4 rounded-lg glass text-center">
                        <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                            💡 Admin? Use your admin credentials to access the dashboard
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
