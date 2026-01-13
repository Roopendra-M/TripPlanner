import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Destination } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import { FiSearch, FiMapPin, FiClock, FiGrid, FiUmbrella, FiTriangle, FiStar } from 'react-icons/fi';
import { MdCastle, MdForest, MdLocationCity } from 'react-icons/md';

const Home: React.FC = () => {
    const navigate = useNavigate();
    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('');

    useEffect(() => {
        fetchDestinations();
    }, [category]);

    const fetchDestinations = async () => {
        try {
            const params: any = {};
            if (category) params.category = category;
            const response = await api.get('/api/destinations', { params });
            setDestinations(response.data);
        } catch (error) {
            console.error('Error fetching destinations:', error);
        } finally {
            setLoading(false);
        }
    };

    const categories = [
        { value: '', label: 'All', icon: FiGrid },
        { value: 'beach', label: 'Beach', icon: FiUmbrella },
        { value: 'mountain', label: 'Mountain', icon: FiTriangle }, // Using Triangle as minimal mountain
        { value: 'city', label: 'City', icon: MdLocationCity },
        { value: 'historical', label: 'History', icon: MdCastle },
        { value: 'forest', label: 'Forest', icon: MdForest }
    ];

    const filteredDestinations = destinations.filter(dest =>
        dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome Back! 👋</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">Where would you like to go today?</p>
                    </div>
                </div>

                {/* Search & Filter Bar */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 mb-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Search */}
                        <div className="flex-1 relative">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search destinations, locations..."
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="flex overflow-x-auto gap-2 pb-2 md:pb-0 scrollbar-hide">
                            {categories.map((cat) => (
                                <button
                                    key={cat.value}
                                    onClick={() => setCategory(cat.value)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${category === cat.value
                                        ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium'
                                        : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                                        }`}
                                >
                                    <cat.icon className="w-4 h-4" />
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Results */}
                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredDestinations.map((dest) => (
                            <motion.div
                                key={dest._id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                whileHover={{ y: -5 }}
                                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all cursor-pointer group"
                                onClick={() => navigate(`/destination/${dest._id}`)}
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={dest.images[0]}
                                        alt={dest.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-sm">
                                        <FiStar className="text-yellow-400 fill-current" /> {dest.rating || 'New'}
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1">{dest.name}</h3>
                                        <span className="text-primary-600 dark:text-primary-400 font-bold">${dest.price}</span>
                                    </div>
                                    <div className="flex items-center text-gray-500 dark:text-gray-400 text-xs mb-4">
                                        <FiMapPin className="w-3 h-3 mr-1" /> {dest.location}
                                        <span className="mx-2">•</span>
                                        <FiClock className="w-3 h-3 mr-1" /> {dest.duration} Days
                                    </div>
                                    <button className="w-full py-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg text-sm font-medium hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
