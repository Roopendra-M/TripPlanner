import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

interface Booking {
    _id: string;
    user_id: any;
    destination_id: any;
    booking_date: string;
    travel_date: string;
    travelers: number;
    total_price: number;
    status: 'pending' | 'confirmed' | 'cancelled';
    payment_status: 'pending' | 'completed';
}

const ManageBookings: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [paymentFilter, setPaymentFilter] = useState('');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await api.get('/api/bookings');
            setBookings(response.data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id: string, newStatus: string) => {
        try {
            await api.put(`/api/bookings/${id}`, { status: newStatus });
            setBookings(bookings.map(b =>
                b._id === id ? { ...b, status: newStatus as any } : b
            ));
        } catch (error) {
            console.error('Error updating booking:', error);
            alert('Failed to update booking status');
        }
    };

    const filteredBookings = bookings.filter(booking => {
        const matchesSearch =
            booking.destination_id?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.user_id?.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = !statusFilter || booking.status === statusFilter;
        const matchesPayment = !paymentFilter || booking.payment_status === paymentFilter;
        return matchesSearch && matchesStatus && matchesPayment;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'confirmed': return 'var(--accent-success)';
            case 'pending': return 'var(--accent-warning)';
            case 'cancelled': return 'var(--accent-error)';
            default: return 'var(--text-tertiary)';
        }
    };

    const stats = {
        total: bookings.length,
        confirmed: bookings.filter(b => b.status === 'confirmed').length,
        pending: bookings.filter(b => b.status === 'pending').length,
        cancelled: bookings.filter(b => b.status === 'cancelled').length,
        revenue: bookings.reduce((sum, b) => sum + (b.payment_status === 'completed' ? b.total_price : 0), 0)
    };

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-5xl font-bold mb-4">Manage Bookings</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        View and manage all customer bookings
                    </p>
                </motion.div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                    <div className="glass-card p-4 rounded-xl text-center">
                        <div className="text-3xl mb-2">📊</div>
                        <div className="text-2xl font-bold">{stats.total}</div>
                        <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Total</div>
                    </div>
                    <div className="glass-card p-4 rounded-xl text-center">
                        <div className="text-3xl mb-2">✅</div>
                        <div className="text-2xl font-bold">{stats.confirmed}</div>
                        <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Confirmed</div>
                    </div>
                    <div className="glass-card p-4 rounded-xl text-center">
                        <div className="text-3xl mb-2">⏳</div>
                        <div className="text-2xl font-bold">{stats.pending}</div>
                        <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Pending</div>
                    </div>
                    <div className="glass-card p-4 rounded-xl text-center">
                        <div className="text-3xl mb-2">❌</div>
                        <div className="text-2xl font-bold">{stats.cancelled}</div>
                        <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Cancelled</div>
                    </div>
                    <div className="glass-card p-4 rounded-xl text-center">
                        <div className="text-3xl mb-2">💰</div>
                        <div className="text-2xl font-bold">${stats.revenue.toLocaleString()}</div>
                        <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Revenue</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="glass-card p-6 rounded-2xl mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block mb-2 font-medium">🔍 Search</label>
                            <input
                                type="text"
                                placeholder="Search by destination or user..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input-field"
                            />
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">📋 Status</label>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="input-field"
                            >
                                <option value="">All Statuses</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="pending">Pending</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">💳 Payment</label>
                            <select
                                value={paymentFilter}
                                onChange={(e) => setPaymentFilter(e.target.value)}
                                className="input-field"
                            >
                                <option value="">All Payments</option>
                                <option value="completed">Completed</option>
                                <option value="pending">Pending</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Bookings Table */}
                {loading ? (
                    <LoadingSpinner />
                ) : filteredBookings.length === 0 ? (
                    <div className="glass-card p-12 rounded-2xl text-center">
                        <div className="text-6xl mb-4">📭</div>
                        <h3 className="text-2xl font-bold mb-2">No Bookings Found</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {searchTerm || statusFilter || paymentFilter ? 'Try adjusting your filters' : 'No bookings yet'}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredBookings.map((booking, index) => (
                            <motion.div
                                key={booking._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="glass-card p-6 rounded-2xl"
                            >
                                <div className="flex flex-col md:flex-row gap-6">
                                    {/* Destination Image */}
                                    <div className="md:w-48 flex-shrink-0">
                                        <img
                                            src={booking.destination_id?.images?.[0] || 'https://via.placeholder.com/300x200'}
                                            alt={booking.destination_id?.name || 'Destination'}
                                            className="w-full h-32 object-cover rounded-xl"
                                        />
                                    </div>

                                    {/* Booking Details */}
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold mb-1">
                                                    {booking.destination_id?.name || 'Unknown Destination'}
                                                </h3>
                                                <p style={{ color: 'var(--text-secondary)' }}>
                                                    👤 {booking.user_id?.full_name || 'Unknown User'} ({booking.user_id?.email})
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-3xl font-bold mb-1" style={{ color: 'var(--accent-primary)' }}>
                                                    ${booking.total_price}
                                                </div>
                                                <span
                                                    className="px-3 py-1 rounded-full text-sm font-semibold"
                                                    style={{
                                                        background: booking.payment_status === 'completed' ? 'var(--accent-success)' : 'var(--accent-warning)',
                                                        color: 'white'
                                                    }}
                                                >
                                                    {booking.payment_status === 'completed' ? '✅ Paid' : '⏳ Payment Pending'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                            <div>
                                                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>Travel Date</p>
                                                <p className="font-semibold">📅 {new Date(booking.travel_date).toLocaleDateString()}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>Travelers</p>
                                                <p className="font-semibold">👥 {booking.travelers}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>Booked On</p>
                                                <p className="font-semibold">📝 {new Date(booking.booking_date).toLocaleDateString()}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>Status</p>
                                                <select
                                                    value={booking.status}
                                                    onChange={(e) => handleStatusUpdate(booking._id, e.target.value)}
                                                    className="px-3 py-1 rounded-lg text-sm font-semibold"
                                                    style={{
                                                        background: getStatusColor(booking.status),
                                                        color: 'white',
                                                        border: 'none'
                                                    }}
                                                >
                                                    <option value="pending">Pending</option>
                                                    <option value="confirmed">Confirmed</option>
                                                    <option value="cancelled">Cancelled</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="flex gap-2">
                                            <button className="btn-secondary px-4 py-2 rounded-lg text-sm">
                                                📧 Email User
                                            </button>
                                            <button className="btn-secondary px-4 py-2 rounded-lg text-sm">
                                                📄 View Details
                                            </button>
                                        </div>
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

export default ManageBookings;
