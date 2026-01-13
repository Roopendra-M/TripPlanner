import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Destination } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

const Wishlist: React.FC = () => {
    const [wishlist, setWishlist] = useState<Destination[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {
        try {
            // For now, using localStorage. Will be replaced with API call
            const savedWishlist = localStorage.getItem('wishlist');
            if (savedWishlist) {
                const wishlistIds = JSON.parse(savedWishlist);
                const destinations = await Promise.all(
                    wishlistIds.map((id: string) => api.get(`/api/destinations/${id}`))
                );
                setWishlist(destinations.map(res => res.data));
            }
        } catch (error) {
            console.error('Error fetching wishlist:', error);
        } finally {
            setLoading(false);
        }
    };

    const removeFromWishlist = (id: string) => {
        const savedWishlist = localStorage.getItem('wishlist');
        if (savedWishlist) {
            const wishlistIds = JSON.parse(savedWishlist);
            const updated = wishlistIds.filter((wId: string) => wId !== id);
            localStorage.setItem('wishlist', JSON.stringify(updated));
            setWishlist(wishlist.filter(d => d._id !== id));
        }
    };

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-5xl font-bold mb-4">❤️ My Wishlist</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Save your favorite destinations and plan your future adventures
                    </p>
                </motion.div>

                {loading ? (
                    <LoadingSpinner />
                ) : wishlist.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-20"
                    >
                        <div className="text-8xl mb-6">💔</div>
                        <h3 className="text-3xl font-bold mb-4">Your Wishlist is Empty</h3>
                        <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
                            Start adding destinations you'd love to visit!
                        </p>
                        <Link to="/" className="btn-primary px-8 py-4 rounded-xl inline-block text-lg">
                            🌍 Explore Destinations
                        </Link>
                    </motion.div>
                ) : (
                    <>
                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <div className="glass-card p-6 rounded-2xl text-center">
                                <div className="text-4xl mb-2">❤️</div>
                                <div className="text-3xl font-bold">{wishlist.length}</div>
                                <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                    Saved Destinations
                                </div>
                            </div>
                            <div className="glass-card p-6 rounded-2xl text-center">
                                <div className="text-4xl mb-2">💰</div>
                                <div className="text-3xl font-bold">
                                    ${wishlist.reduce((sum, d) => sum + d.price, 0).toLocaleString()}
                                </div>
                                <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                    Total Estimated Cost
                                </div>
                            </div>
                            <div className="glass-card p-6 rounded-2xl text-center">
                                <div className="text-4xl mb-2">⏱️</div>
                                <div className="text-3xl font-bold">
                                    {wishlist.reduce((sum, d) => sum + d.duration, 0)}
                                </div>
                                <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                    Total Days
                                </div>
                            </div>
                        </div>

                        {/* Wishlist Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {wishlist.map((destination, index) => (
                                <motion.div
                                    key={destination._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass-card rounded-2xl overflow-hidden hover-lift"
                                >
                                    <div className="relative h-56">
                                        <img
                                            src={destination.images[0]}
                                            alt={destination.name}
                                            className="w-full h-full object-cover"
                                        />
                                        <button
                                            onClick={() => removeFromWishlist(destination._id)}
                                            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-2xl hover:scale-110 transition-transform"
                                        >
                                            💔
                                        </button>
                                        <div className="absolute top-4 left-4">
                                            <span className="px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-sm rounded-full capitalize">
                                                {destination.category}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>
                                        <p className="mb-4 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                                            {destination.description}
                                        </p>
                                        <div className="flex items-center justify-between mb-4">
                                            <span style={{ color: 'var(--text-tertiary)' }}>
                                                📍 {destination.location}
                                            </span>
                                            <span style={{ color: 'var(--text-tertiary)' }}>
                                                ⏱️ {destination.duration} days
                                            </span>
                                        </div>
                                        <div className="flex gap-2">
                                            <Link
                                                to={`/destination/${destination._id}`}
                                                className="flex-1 btn-primary py-2 rounded-lg text-center"
                                            >
                                                View Details
                                            </Link>
                                            <Link
                                                to={`/booking/${destination._id}`}
                                                className="flex-1 btn-secondary py-2 rounded-lg text-center"
                                            >
                                                Book Now
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Share Wishlist */}
                        <div className="mt-12 glass-card p-8 rounded-2xl text-center">
                            <h3 className="text-2xl font-bold mb-4">📤 Share Your Wishlist</h3>
                            <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                                Share your travel dreams with friends and family!
                            </p>
                            <div className="flex justify-center gap-4">
                                <button className="btn-secondary px-6 py-3 rounded-xl">
                                    📧 Email
                                </button>
                                <button className="btn-secondary px-6 py-3 rounded-xl">
                                    📱 WhatsApp
                                </button>
                                <button className="btn-secondary px-6 py-3 rounded-xl">
                                    🔗 Copy Link
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
