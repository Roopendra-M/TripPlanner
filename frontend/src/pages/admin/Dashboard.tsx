import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../services/api';
import StatCard from '../../components/StatCard';

interface DashboardStats {
    totalDestinations: number;
    totalBookings: number;
    totalUsers: number;
    totalRevenue: number;
    recentBookings: any[];
    popularDestinations: any[];
}

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState<DashboardStats>({
        totalDestinations: 0,
        totalBookings: 0,
        totalUsers: 0,
        totalRevenue: 0,
        recentBookings: [],
        popularDestinations: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Fetch all data in parallel
            const [destinations, bookings, users] = await Promise.all([
                api.get('/api/destinations'),
                api.get('/api/bookings'),
                api.get('/api/users')
            ]);

            const totalRevenue = bookings.data.reduce((sum: number, booking: any) =>
                sum + (booking.total_price || 0), 0
            );

            setStats({
                totalDestinations: destinations.data.length,
                totalBookings: bookings.data.length,
                totalUsers: users.data.length,
                totalRevenue,
                recentBookings: bookings.data.slice(0, 5),
                popularDestinations: destinations.data.slice(0, 5)
            });
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const quickActions = [
        { icon: '➕', label: 'Add Destination', link: '/admin/destinations', color: 'var(--accent-primary)' },
        { icon: '📋', label: 'View Bookings', link: '/admin/bookings', color: 'var(--accent-secondary)' },
        { icon: '👥', label: 'Manage Users', link: '/admin/users', color: 'var(--accent-tertiary)' },
        { icon: '📊', label: 'View Reports', link: '#', color: 'var(--accent-success)' }
    ];

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-5xl font-bold mb-4">Admin Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Welcome back! Here's what's happening with your platform.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <StatCard
                            icon="🌍"
                            title="Total Destinations"
                            value={stats.totalDestinations}
                            subtitle="Active destinations"
                            trend={{ value: 12, isPositive: true }}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <StatCard
                            icon="📅"
                            title="Total Bookings"
                            value={stats.totalBookings}
                            subtitle="All time bookings"
                            trend={{ value: 8, isPositive: true }}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <StatCard
                            icon="👥"
                            title="Total Users"
                            value={stats.totalUsers}
                            subtitle="Registered users"
                            trend={{ value: 15, isPositive: true }}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <StatCard
                            icon="💰"
                            title="Total Revenue"
                            value={`$${stats.totalRevenue.toLocaleString()}`}
                            subtitle="All time revenue"
                            trend={{ value: 23, isPositive: true }}
                        />
                    </motion.div>
                </div>

                {/* Quick Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-bold mb-6">⚡ Quick Actions</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {quickActions.map((action, index) => (
                            <Link
                                key={index}
                                to={action.link}
                                className="glass-card p-6 rounded-2xl text-center hover-lift"
                            >
                                <div className="text-5xl mb-3">{action.icon}</div>
                                <p className="font-semibold">{action.label}</p>
                            </Link>
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Bookings */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                        className="glass-card p-6 rounded-2xl"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold">📋 Recent Bookings</h3>
                            <Link to="/admin/bookings" className="text-sm font-semibold hover:underline" style={{ color: 'var(--accent-primary)' }}>
                                View All →
                            </Link>
                        </div>

                        {stats.recentBookings.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">📭</div>
                                <p style={{ color: 'var(--text-tertiary)' }}>No bookings yet</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {stats.recentBookings.map((booking, index) => (
                                    <div
                                        key={booking._id || index}
                                        className="p-4 rounded-xl hover-lift"
                                        style={{ background: 'var(--bg-secondary)' }}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <p className="font-semibold">
                                                    {booking.destination_id?.name || 'Unknown Destination'}
                                                </p>
                                                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                                    {booking.travelers} traveler{booking.travelers !== 1 ? 's' : ''}
                                                </p>
                                            </div>
                                            <span
                                                className="px-3 py-1 rounded-full text-sm font-semibold"
                                                style={{
                                                    background: booking.status === 'confirmed' ? 'var(--accent-success)' :
                                                        booking.status === 'pending' ? 'var(--accent-warning)' :
                                                            'var(--accent-error)',
                                                    color: 'white'
                                                }}
                                            >
                                                {booking.status}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span style={{ color: 'var(--text-secondary)' }}>
                                                {new Date(booking.travel_date).toLocaleDateString()}
                                            </span>
                                            <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                                                ${booking.total_price}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* Popular Destinations */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 }}
                        className="glass-card p-6 rounded-2xl"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold">🔥 Popular Destinations</h3>
                            <Link to="/admin/destinations" className="text-sm font-semibold hover:underline" style={{ color: 'var(--accent-primary)' }}>
                                Manage →
                            </Link>
                        </div>

                        {stats.popularDestinations.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">🗺️</div>
                                <p style={{ color: 'var(--text-tertiary)' }}>No destinations yet</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {stats.popularDestinations.map((destination, index) => (
                                    <div
                                        key={destination._id || index}
                                        className="flex gap-4 p-3 rounded-xl hover-lift"
                                        style={{ background: 'var(--bg-secondary)' }}
                                    >
                                        <img
                                            src={destination.images[0]}
                                            alt={destination.name}
                                            className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold truncate">{destination.name}</p>
                                            <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>
                                                📍 {destination.location}
                                            </p>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm px-2 py-1 rounded-full capitalize" style={{ background: 'var(--bg-tertiary)' }}>
                                                    {destination.category}
                                                </span>
                                                <span className="text-sm font-bold" style={{ color: 'var(--accent-primary)' }}>
                                                    ${destination.price}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* System Status */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-8 glass-card p-6 rounded-2xl"
                >
                    <h3 className="text-2xl font-bold mb-6">⚙️ System Status</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                            <div className="text-4xl mb-2">✅</div>
                            <p className="font-semibold mb-1">API Status</p>
                            <p className="text-sm" style={{ color: 'var(--accent-success)' }}>Operational</p>
                        </div>
                        <div className="text-center p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                            <div className="text-4xl mb-2">💾</div>
                            <p className="font-semibold mb-1">Database</p>
                            <p className="text-sm" style={{ color: 'var(--accent-success)' }}>Connected</p>
                        </div>
                        <div className="text-center p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                            <div className="text-4xl mb-2">🔒</div>
                            <p className="font-semibold mb-1">Security</p>
                            <p className="text-sm" style={{ color: 'var(--accent-success)' }}>Secure</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AdminDashboard;
