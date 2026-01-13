import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

interface Booking {
    _id: string;
    destination_id: any;
    booking_date: string;
    travel_date: string;
    travelers: number;
    total_price: number;
    status: 'pending' | 'confirmed' | 'cancelled';
    payment_status: 'pending' | 'completed';
}

const MyBookings: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await api.get('/api/bookings/my-bookings');
            setBookings(response.data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const upcomingBookings = bookings.filter(b =>
        new Date(b.travel_date) >= new Date() && b.status !== 'cancelled'
    );

    const pastBookings = bookings.filter(b =>
        new Date(b.travel_date) < new Date() || b.status === 'cancelled'
    );

    const displayBookings = activeTab === 'upcoming' ? upcomingBookings : pastBookings;

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed': return 'var(--accent-success)';
            case 'pending': return 'var(--accent-warning)';
            case 'cancelled': return 'var(--accent-error)';
            default: return 'var(--text-tertiary)';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'confirmed': return '✅';
            case 'pending': return '⏳';
            case 'cancelled': return '❌';
            default: return '📋';
        }
    };

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-5xl font-bold mb-4">My Bookings</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Manage and track all your travel bookings
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className="flex justify-center gap-4 mb-8">
                    <button
                        onClick={() => setActiveTab('upcoming')}
                        className={`px-8 py-3 rounded-xl font-semibold transition-all ${activeTab === 'upcoming'
                                ? 'gradient-primary text-white shadow-lg'
                                : 'glass-card'
                            }`}
                    >
                        ✈️ Upcoming Trips ({upcomingBookings.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('past')}
                        className={`px-8 py-3 rounded-xl font-semibold transition-all ${activeTab === 'past'
                                ? 'gradient-primary text-white shadow-lg'
                                : 'glass-card'
                            }`}
                    >
                        📅 Past Trips ({pastBookings.length})
                    </button>
                </div>

                {/* Bookings List */}
                {loading ? (
                    <LoadingSpinner />
                ) : displayBookings.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-20"
                    >
                        <div className="text-8xl mb-6">
                            {activeTab === 'upcoming' ? '🗺️' : '📚'}
                        </div>
                        <h3 className="text-3xl font-bold mb-4">
                            {activeTab === 'upcoming' ? 'No Upcoming Trips' : 'No Past Trips'}
                        </h3>
                        <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
                            {activeTab === 'upcoming'
                                ? 'Start planning your next adventure!'
                                : 'Your travel history will appear here'}
                        </p>
                        {activeTab === 'upcoming' && (
                            <Link to="/" className="btn-primary px-8 py-4 rounded-xl inline-block text-lg">
                                🌍 Explore Destinations
                            </Link>
                        )}
                    </motion.div>
                ) : (
                    <div className="space-y-6">
                        {displayBookings.map((booking, index) => (
                            <motion.div
                                key={booking._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card rounded-2xl overflow-hidden hover-lift"
                            >
                                <div className="md:flex">
                                    {/* Image */}
                                    <div className="md:w-80 h-48 md:h-auto relative flex-shrink-0">
                                        <img
                                            src={booking.destination_id?.images?.[0] || 'https://via.placeholder.com/400x300'}
                                            alt={booking.destination_id?.name || 'Destination'}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <span
                                                className="px-4 py-2 rounded-full font-semibold text-white shadow-lg"
                                                style={{ background: getStatusColor(booking.status) }}
                                            >
                                                {getStatusIcon(booking.status)} {booking.status.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 p-6">
                                        <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
                                            <div>
                                                <h3 className="text-3xl font-bold mb-2">
                                                    {booking.destination_id?.name || 'Unknown Destination'}
                                                </h3>
                                                <p style={{ color: 'var(--text-secondary)' }}>
                                                    📍 {booking.destination_id?.location || 'Location not available'}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-3xl font-bold" style={{ color: 'var(--accent-primary)' }}>
                                                    ${booking.total_price}
                                                </div>
                                                <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                                    Total Price
                                                </div>
                                            </div>
                                        </div>

                                        {/* Booking Info Grid */}
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                            <div>
                                                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>
                                                    Travel Date
                                                </p>
                                                <p className="font-semibold">
                                                    📅 {new Date(booking.travel_date).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>
                                                    Travelers
                                                </p>
                                                <p className="font-semibold">
                                                    👥 {booking.travelers} {booking.travelers === 1 ? 'Person' : 'People'}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>
                                                    Booking Date
                                                </p>
                                                <p className="font-semibold">
                                                    📝 {new Date(booking.booking_date).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>
                                                    Payment
                                                </p>
                                                <p className="font-semibold">
                                                    {booking.payment_status === 'completed' ? '✅ Paid' : '⏳ Pending'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-3">
                                            <Link
                                                to={`/destination/${booking.destination_id?._id}`}
                                                className="btn-primary px-6 py-2 rounded-lg"
                                            >
                                                📍 View Destination
                                            </Link>
                                            {booking.status === 'confirmed' && activeTab === 'upcoming' && (
                                                <>
                                                    <button className="btn-secondary px-6 py-2 rounded-lg">
                                                        📥 Download Voucher
                                                    </button>
                                                    <button className="btn-secondary px-6 py-2 rounded-lg">
                                                        ✏️ Modify Booking
                                                    </button>
                                                </>
                                            )}
                                            {activeTab === 'past' && booking.status === 'confirmed' && (
                                                <button className="btn-secondary px-6 py-2 rounded-lg">
                                                    ⭐ Write Review
                                                </button>
                                            )}
                                            {booking.status === 'pending' && (
                                                <button
                                                    className="px-6 py-2 rounded-lg font-semibold"
                                                    style={{
                                                        background: 'var(--accent-error)',
                                                        color: 'white'
                                                    }}
                                                >
                                                    ❌ Cancel Booking
                                                </button>
                                            )}
                                        </div>

                                        {/* Countdown for upcoming trips */}
                                        {activeTab === 'upcoming' && booking.status === 'confirmed' && (
                                            <div className="mt-4 p-4 rounded-lg gradient-animated text-white text-center">
                                                <p className="text-sm mb-1">Your trip starts in</p>
                                                <p className="text-2xl font-bold">
                                                    {Math.ceil((new Date(booking.travel_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyBookings;
