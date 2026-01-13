import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Destination } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

type TabType = 'overview' | 'itinerary' | 'reviews';

const DestinationDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [destination, setDestination] = useState<Destination | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<TabType>('overview');
    const [selectedImage, setSelectedImage] = useState(0);

    useEffect(() => {
        if (id) {
            fetchDestination();
        }
    }, [id]);

    const fetchDestination = async () => {
        try {
            const response = await api.get(`/api/destinations/${id}`);
            setDestination(response.data);
        } catch (error) {
            console.error('Error fetching destination:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!destination) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">🗺️</div>
                    <h2 className="text-3xl font-bold mb-4">Destination Not Found</h2>
                    <Link to="/" className="btn-primary px-8 py-3 rounded-xl inline-block">
                        Back to Destinations
                    </Link>
                </div>
            </div>
        );
    }

    const tabs = [
        { id: 'overview' as TabType, label: 'Overview', icon: '📋' },
        { id: 'itinerary' as TabType, label: 'Itinerary', icon: '🗓️' },
        { id: 'reviews' as TabType, label: 'Reviews', icon: '⭐' }
    ];

    return (
        <div className="min-h-screen pb-12">
            {/* Image Gallery */}
            <div className="relative h-[60vh] bg-black">
                <motion.img
                    key={selectedImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    src={destination.images[selectedImage]}
                    alt={destination.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Image Navigation */}
                {destination.images.length > 1 && (
                    <>
                        <button
                            onClick={() => setSelectedImage(prev => prev > 0 ? prev - 1 : destination.images.length - 1)}
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white text-2xl hover:bg-white/30 transition-all"
                        >
                            ←
                        </button>
                        <button
                            onClick={() => setSelectedImage(prev => prev < destination.images.length - 1 ? prev + 1 : 0)}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white text-2xl hover:bg-white/30 transition-all"
                        >
                            →
                        </button>
                    </>
                )}

                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white capitalize">
                                    {destination.category}
                                </span>
                                {destination.rating && (
                                    <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white flex items-center gap-2">
                                        ⭐ {destination.rating}
                                    </span>
                                )}
                            </div>
                            <h1 className="text-5xl md:text-6xl font-bold text-white mb-3">
                                {destination.name}
                            </h1>
                            <p className="text-xl text-white/90 flex items-center gap-2">
                                📍 {destination.location}
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Thumbnail Strip */}
                {destination.images.length > 1 && (
                    <div className="absolute bottom-24 left-0 right-0">
                        <div className="max-w-7xl mx-auto px-8">
                            <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2">
                                {destination.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx
                                                ? 'border-white scale-110'
                                                : 'border-white/30 hover:border-white/60'
                                            }`}
                                    >
                                        <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Tabs */}
                        <div className="glass-card rounded-2xl p-2 mb-6 flex gap-2">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${activeTab === tab.id
                                            ? 'gradient-primary text-white shadow-lg'
                                            : 'hover:bg-white/5'
                                        }`}
                                >
                                    <span className="mr-2">{tab.icon}</span>
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="glass-card rounded-2xl p-8">
                            {activeTab === 'overview' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <h2 className="text-3xl font-bold mb-6">About This Destination</h2>
                                    <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                        {destination.description}
                                    </p>

                                    <div className="grid grid-cols-2 gap-6 mb-8">
                                        <div className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                                            <div className="text-3xl mb-2">⏱️</div>
                                            <div className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>Duration</div>
                                            <div className="text-2xl font-bold">{destination.duration} Days</div>
                                        </div>
                                        <div className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                                            <div className="text-3xl mb-2">💰</div>
                                            <div className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>Price</div>
                                            <div className="text-2xl font-bold">${destination.price}</div>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4">What's Included</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                                        {['Accommodation', 'Meals', 'Transportation', 'Tour Guide', 'Activities', 'Travel Insurance'].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
                                                <span className="text-2xl">✅</span>
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4">Not Included</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {['International Flights', 'Personal Expenses', 'Tips & Gratuities'].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
                                                <span className="text-2xl">❌</span>
                                                <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === 'itinerary' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <h2 className="text-3xl font-bold mb-6">Day-by-Day Itinerary</h2>
                                    {destination.itinerary && destination.itinerary.length > 0 ? (
                                        <div className="space-y-6">
                                            {destination.itinerary.map((day, idx) => (
                                                <div key={idx} className="flex gap-4">
                                                    <div className="flex-shrink-0 w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-xl">
                                                        {day.day}
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="text-xl font-bold mb-3">{day.title}</h4>
                                                        <ul className="space-y-2">
                                                            {day.activities.map((activity, actIdx) => (
                                                                <li key={actIdx} className="flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
                                                                    <span className="text-lg mt-1">•</span>
                                                                    <span>{activity}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="text-6xl mb-4">📅</div>
                                            <p style={{ color: 'var(--text-secondary)' }}>
                                                Detailed itinerary coming soon!
                                            </p>
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {activeTab === 'reviews' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <h2 className="text-3xl font-bold mb-6">Traveler Reviews</h2>
                                    <div className="text-center py-12">
                                        <div className="text-6xl mb-4">⭐</div>
                                        <p style={{ color: 'var(--text-secondary)' }}>
                                            No reviews yet. Be the first to review this destination!
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>

                    {/* Booking Card - Sticky */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-2xl p-6 sticky top-24">
                            <div className="text-center mb-6">
                                <div className="text-sm mb-2" style={{ color: 'var(--text-tertiary)' }}>
                                    Starting from
                                </div>
                                <div className="text-5xl font-bold mb-1" style={{ color: 'var(--accent-primary)' }}>
                                    ${destination.price}
                                </div>
                                <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                    per person
                                </div>
                            </div>

                            <div className="space-y-4 mb-6">
                                <div className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>⏱️ Duration</span>
                                    <span className="font-semibold">{destination.duration} Days</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>📍 Location</span>
                                    <span className="font-semibold">{destination.location}</span>
                                </div>
                                {destination.rating && (
                                    <div className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
                                        <span style={{ color: 'var(--text-secondary)' }}>⭐ Rating</span>
                                        <span className="font-semibold">{destination.rating} / 5.0</span>
                                    </div>
                                )}
                            </div>

                            <Link
                                to={`/booking/${destination._id}`}
                                className="block w-full btn-primary py-4 rounded-xl text-center text-lg font-semibold mb-3"
                            >
                                🎫 Book Now
                            </Link>

                            <button className="w-full btn-secondary py-3 rounded-xl text-center font-semibold">
                                ❤️ Add to Wishlist
                            </button>

                            <div className="mt-6 pt-6 border-t text-center" style={{ borderColor: 'var(--border-primary)' }}>
                                <p className="text-sm mb-2" style={{ color: 'var(--text-tertiary)' }}>
                                    Need help planning?
                                </p>
                                <button className="text-sm font-semibold hover:underline" style={{ color: 'var(--accent-primary)' }}>
                                    📞 Contact Us
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DestinationDetail;
