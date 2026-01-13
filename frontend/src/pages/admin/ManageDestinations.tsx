import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { Destination } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';

const ManageDestinations: React.FC = () => {
    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingDestination, setEditingDestination] = useState<Destination | null>(null);

    useEffect(() => {
        fetchDestinations();
    }, []);

    const fetchDestinations = async () => {
        try {
            const response = await api.get('/api/destinations');
            setDestinations(response.data);
        } catch (error) {
            console.error('Error fetching destinations:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this destination?')) return;

        try {
            await api.delete(`/api/destinations/${id}`);
            setDestinations(destinations.filter(d => d._id !== id));
        } catch (error) {
            console.error('Error deleting destination:', error);
            alert('Failed to delete destination');
        }
    };

    const filteredDestinations = destinations.filter(dest => {
        const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            dest.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = !categoryFilter || dest.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-5xl font-bold">Manage Destinations</h1>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="btn-primary px-6 py-3 rounded-xl"
                        >
                            ➕ Add New Destination
                        </button>
                    </div>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Create, edit, and manage all travel destinations
                    </p>
                </motion.div>

                {/* Filters */}
                <div className="glass-card p-6 rounded-2xl mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-2 font-medium">🔍 Search</label>
                            <input
                                type="text"
                                placeholder="Search by name or location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input-field"
                            />
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">📂 Category</label>
                            <select
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="input-field"
                            >
                                <option value="">All Categories</option>
                                <option value="beach">Beach</option>
                                <option value="mountain">Mountain</option>
                                <option value="city">City</option>
                                <option value="historical">Historical</option>
                                <option value="forest">Forest</option>
                            </select>
                        </div>
                    </div>
                    <div className="mt-4 text-center">
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Showing <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                                {filteredDestinations.length}
                            </span> of {destinations.length} destinations
                        </p>
                    </div>
                </div>

                {/* Destinations Table */}
                {loading ? (
                    <LoadingSpinner />
                ) : filteredDestinations.length === 0 ? (
                    <div className="glass-card p-12 rounded-2xl text-center">
                        <div className="text-6xl mb-4">🗺️</div>
                        <h3 className="text-2xl font-bold mb-2">No Destinations Found</h3>
                        <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                            {searchTerm || categoryFilter ? 'Try adjusting your filters' : 'Start by adding your first destination'}
                        </p>
                        {!searchTerm && !categoryFilter && (
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="btn-primary px-8 py-3 rounded-xl"
                            >
                                ➕ Add First Destination
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="glass-card rounded-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr style={{ background: 'var(--bg-secondary)' }}>
                                        <th className="text-left p-4 font-semibold">Image</th>
                                        <th className="text-left p-4 font-semibold">Name</th>
                                        <th className="text-left p-4 font-semibold">Location</th>
                                        <th className="text-left p-4 font-semibold">Category</th>
                                        <th className="text-left p-4 font-semibold">Price</th>
                                        <th className="text-left p-4 font-semibold">Duration</th>
                                        <th className="text-left p-4 font-semibold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredDestinations.map((destination, index) => (
                                        <motion.tr
                                            key={destination._id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="border-t hover:bg-white/5 transition-colors"
                                            style={{ borderColor: 'var(--border-primary)' }}
                                        >
                                            <td className="p-4">
                                                <img
                                                    src={destination.images[0]}
                                                    alt={destination.name}
                                                    className="w-20 h-16 object-cover rounded-lg"
                                                />
                                            </td>
                                            <td className="p-4">
                                                <p className="font-semibold">{destination.name}</p>
                                            </td>
                                            <td className="p-4">
                                                <p style={{ color: 'var(--text-secondary)' }}>
                                                    📍 {destination.location}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <span className="px-3 py-1 rounded-full text-sm capitalize" style={{ background: 'var(--bg-tertiary)' }}>
                                                    {destination.category}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <p className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                                                    ${destination.price}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <p>{destination.duration} days</p>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => setEditingDestination(destination)}
                                                        className="px-3 py-1 rounded-lg text-sm font-semibold hover:scale-105 transition-transform"
                                                        style={{ background: 'var(--accent-primary)', color: 'white' }}
                                                    >
                                                        ✏️ Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(destination._id)}
                                                        className="px-3 py-1 rounded-lg text-sm font-semibold hover:scale-105 transition-transform"
                                                        style={{ background: 'var(--accent-error)', color: 'white' }}
                                                    >
                                                        🗑️ Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Add/Edit Modal Placeholder */}
                {(showAddModal || editingDestination) && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="glass-card p-8 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-3xl font-bold">
                                    {editingDestination ? '✏️ Edit Destination' : '➕ Add New Destination'}
                                </h2>
                                <button
                                    onClick={() => {
                                        setShowAddModal(false);
                                        setEditingDestination(null);
                                    }}
                                    className="text-3xl hover:scale-110 transition-transform"
                                >
                                    ✖️
                                </button>
                            </div>
                            <div className="text-center py-12">
                                <p style={{ color: 'var(--text-secondary)' }}>
                                    Form implementation coming soon!
                                </p>
                                <p className="text-sm mt-2" style={{ color: 'var(--text-tertiary)' }}>
                                    This will include fields for name, location, description, price, duration, category, images, and itinerary.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageDestinations;
