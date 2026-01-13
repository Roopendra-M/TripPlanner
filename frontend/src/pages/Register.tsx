import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import signupBg from '../assets/signup_background.png';

const Register: React.FC = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        full_name: '',
        phone: '',
        role: 'user' as 'user' | 'admin',
    });
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validate passwords match
        if (formData.password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Validate password length
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            await register(formData);
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Registration failed. Please try again.');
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
                        backgroundImage: `url(${signupBg})`
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-green-600/30 to-blue-600/30" />
                <div className="absolute inset-0 flex items-center justify-center p-12">
                    <div className="text-white text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-5xl font-bold mb-6"
                        >
                            Begin Your Adventure!
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl text-white/90"
                        >
                            Join thousands of travelers exploring the world
                        </motion.p>
                    </div>
                </div>
            </motion.div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 custom-scrollbar overflow-y-auto" style={{ background: 'var(--bg-primary)' }}>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md"
                >
                    {/* Logo/Brand */}
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold mb-2">Create Account</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Start your travel journey today</p>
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

                    {/* Registration Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Full Name Field */}
                        <div>
                            <label className="block mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                                Full Name
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-xl">
                                    👤
                                </div>
                                <input
                                    type="text"
                                    value={formData.full_name}
                                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                    required
                                    className="input-field pl-12"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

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
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                    className="input-field pl-12"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        {/* Phone Field */}
                        <div>
                            <label className="block mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                                Phone Number <span style={{ color: 'var(--text-tertiary)' }}>(Optional)</span>
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-xl">
                                    📱
                                </div>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="input-field pl-12"
                                    placeholder="+1 (555) 123-4567"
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
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                    minLength={6}
                                    className="input-field pl-12"
                                    placeholder="••••••••"
                                />
                            </div>
                            <p className="mt-1 text-xs" style={{ color: 'var(--text-tertiary)' }}>
                                Must be at least 6 characters
                            </p>
                        </div>

                        {/* Confirm Password Field */}
                        <div>
                            <label className="block mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                                Confirm Password
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-xl">
                                    🔐
                                </div>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    className="input-field pl-12"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {/* Role Selection */}
                        <div>
                            <label className="block mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                                Account Type
                            </label>
                            <select
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value as 'user' | 'admin' })}
                                className="input-field"
                            >
                                <option value="user">Traveler (User Account)</option>
                                <option value="admin">Platform Manager (Admin)</option>
                            </select>
                        </div>

                        {/* Terms and Conditions */}
                        <div className="flex items-start gap-2">
                            <input type="checkbox" required className="mt-1 w-4 h-4 rounded" />
                            <label className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                I agree to the{' '}
                                <a href="#" className="hover:underline" style={{ color: 'var(--accent-primary)' }}>
                                    Terms of Service
                                </a>{' '}
                                and{' '}
                                <a href="#" className="hover:underline" style={{ color: 'var(--accent-primary)' }}>
                                    Privacy Policy
                                </a>
                            </label>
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
                                    <span>Creating Account...</span>
                                </div>
                            ) : (
                                'Create Account'
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-8 flex items-center gap-4">
                        <div className="flex-1 h-px" style={{ background: 'var(--border-primary)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-tertiary)' }}>OR</span>
                        <div className="flex-1 h-px" style={{ background: 'var(--border-primary)' }} />
                    </div>

                    {/* Social Signup (Placeholder) */}
                    <div className="space-y-3">
                        <button className="w-full btn-secondary py-3 rounded-xl flex items-center justify-center gap-3">
                            <span className="text-xl">🔵</span>
                            <span>Sign up with Google</span>
                        </button>
                        <button className="w-full btn-secondary py-3 rounded-xl flex items-center justify-center gap-3">
                            <span className="text-xl">📘</span>
                            <span>Sign up with Facebook</span>
                        </button>
                    </div>

                    {/* Sign In Link */}
                    <div className="mt-8 text-center">
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="font-semibold hover:underline"
                                style={{ color: 'var(--accent-primary)' }}
                            >
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
