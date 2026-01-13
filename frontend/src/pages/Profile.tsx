import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Profile: React.FC = () => {
    const { user } = useAuth();
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        full_name: user?.full_name || '',
        email: user?.email || '',
        phone: user?.phone || '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user) {
            setFormData({
                full_name: user.full_name,
                email: user.email,
                phone: user.phone || '',
            });
        }
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            await api.put('/api/users/profile', formData);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            setEditing(false);
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return null;
    }

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-5xl font-bold mb-4">My Profile</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Manage your account information and preferences
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-1"
                    >
                        <div className="glass-card p-8 rounded-2xl text-center">
                            {/* Avatar */}
                            <div className="w-32 h-32 mx-auto mb-6 rounded-full gradient-primary flex items-center justify-center text-6xl text-white font-bold shadow-2xl">
                                {user.full_name.charAt(0).toUpperCase()}
                            </div>

                            <h2 className="text-2xl font-bold mb-2">{user.full_name}</h2>
                            <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                                {user.email}
                            </p>

                            {/* Role Badge */}
                            <div className="inline-block px-4 py-2 rounded-full mb-6"
                                style={{
                                    background: user.role === 'admin' ? 'var(--accent-warning)' : 'var(--accent-primary)',
                                    color: 'white'
                                }}
                            >
                                {user.role === 'admin' ? '👑 Admin' : '✈️ Traveler'}
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-4 pt-6 border-t" style={{ borderColor: 'var(--border-primary)' }}>
                                <div>
                                    <div className="text-3xl font-bold" style={{ color: 'var(--accent-primary)' }}>
                                        0
                                    </div>
                                    <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                        Trips Booked
                                    </div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold" style={{ color: 'var(--accent-secondary)' }}>
                                        0
                                    </div>
                                    <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                        Reviews
                                    </div>
                                </div>
                            </div>

                            {/* Member Since */}
                            <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--border-primary)' }}>
                                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                    Member since
                                </p>
                                <p className="font-semibold">
                                    {new Date(user.created_at).toLocaleDateString('en-US', {
                                        month: 'long',
                                        year: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Profile Information */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2"
                    >
                        <div className="glass-card p-8 rounded-2xl">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-2xl font-bold">Personal Information</h3>
                                {!editing && (
                                    <button
                                        onClick={() => setEditing(true)}
                                        className="btn-primary px-6 py-2 rounded-lg"
                                    >
                                        ✏️ Edit Profile
                                    </button>
                                )}
                            </div>

                            {/* Message */}
                            {message.text && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`mb-6 p-4 rounded-lg ${message.type === 'success'
                                            ? 'bg-green-500/10 border border-green-500/30 text-green-600'
                                            : 'bg-red-500/10 border border-red-500/30 text-red-600'
                                        }`}
                                >
                                    {message.text}
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Full Name */}
                                <div>
                                    <label className="block mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.full_name}
                                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                        disabled={!editing}
                                        className="input-field"
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        disabled={!editing}
                                        className="input-field"
                                        required
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        disabled={!editing}
                                        className="input-field"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>

                                {/* Action Buttons */}
                                {editing && (
                                    <div className="flex gap-4">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex-1 btn-primary py-3 rounded-lg disabled:opacity-50"
                                        >
                                            {loading ? 'Saving...' : '💾 Save Changes'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditing(false);
                                                setFormData({
                                                    full_name: user.full_name,
                                                    email: user.email,
                                                    phone: user.phone || '',
                                                });
                                                setMessage({ type: '', text: '' });
                                            }}
                                            className="flex-1 btn-secondary py-3 rounded-lg"
                                        >
                                            ❌ Cancel
                                        </button>
                                    </div>
                                )}
                            </form>
                        </div>

                        {/* Additional Settings */}
                        <div className="glass-card p-8 rounded-2xl mt-8">
                            <h3 className="text-2xl font-bold mb-6">Preferences</h3>

                            <div className="space-y-4">
                                {/* Email Notifications */}
                                <div className="flex items-center justify-between p-4 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
                                    <div>
                                        <p className="font-semibold">Email Notifications</p>
                                        <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                            Receive updates about your bookings
                                        </p>
                                    </div>
                                    <label className="relative inline-block w-12 h-6">
                                        <input type="checkbox" className="sr-only peer" defaultChecked />
                                        <div className="w-full h-full bg-gray-400 peer-checked:bg-blue-600 rounded-full peer transition-all"></div>
                                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-6 transition-all"></div>
                                    </label>
                                </div>

                                {/* Newsletter */}
                                <div className="flex items-center justify-between p-4 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
                                    <div>
                                        <p className="font-semibold">Newsletter</p>
                                        <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                            Get travel tips and destination updates
                                        </p>
                                    </div>
                                    <label className="relative inline-block w-12 h-6">
                                        <input type="checkbox" className="sr-only peer" />
                                        <div className="w-full h-full bg-gray-400 peer-checked:bg-blue-600 rounded-full peer transition-all"></div>
                                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-6 transition-all"></div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Danger Zone */}
                        <div className="glass-card p-8 rounded-2xl mt-8 border-2" style={{ borderColor: 'var(--accent-error)' }}>
                            <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--accent-error)' }}>
                                Danger Zone
                            </h3>
                            <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                                Once you delete your account, there is no going back. Please be certain.
                            </p>
                            <button className="px-6 py-3 rounded-lg font-semibold transition-all"
                                style={{
                                    background: 'var(--accent-error)',
                                    color: 'white'
                                }}
                            >
                                🗑️ Delete Account
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
