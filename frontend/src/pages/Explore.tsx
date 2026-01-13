import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiList, FiSearch, FiFilter, FiStar, FiMapPin } from 'react-icons/fi';
import mountainDest from '../assets/mountain_destination_1768289294373.png';
import beachDest from '../assets/beach_destination_1768289272404.png';
import cityDest from '../assets/city_destination_1768289323056.png';

interface Destination {
    id: number;
    name: string;
    location: string;
    price: number;
    rating: number;
    image: string;
    category: string;
    duration: string;
}

const Explore: React.FC = () => {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [priceRange, setPriceRange] = useState<number>(5000);
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    // Sample data - replaced real API call for now
    const destinations: Destination[] = [
        {
            id: 1,
            name: "Swiss Alps Adventure",
            location: "Switzerland",
            price: 1200,
            rating: 4.9,
            image: mountainDest,
            category: "Mountain",
            duration: "7 Days"
        },
        {
            id: 2,
            name: "Bali Paradise",
            location: "Indonesia",
            price: 800,
            rating: 4.8,
            image: beachDest,
            category: "Beach",
            duration: "5 Days"
        },
        {
            id: 3,
            name: "Tokyo Explorer",
            location: "Japan",
            price: 1500,
            rating: 4.7,
            image: cityDest,
            category: "City",
            duration: "6 Days"
        },
        {
            id: 4,
            name: "Santorini Escape",
            location: "Greece",
            price: 1800,
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2938&auto=format&fit=crop",
            category: "Beach",
            duration: "8 Days"
        },
        {
            id: 5,
            name: "Amazon Rainforest",
            location: "Brazil",
            price: 1400,
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1516934024742-b461fba47600?q=80&w=2787&auto=format&fit=crop",
            category: "Nature",
            duration: "9 Days"
        },
        {
            id: 6,
            name: "Paris Getaway",
            location: "France",
            price: 1350,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2946&auto=format&fit=crop",
            category: "City",
            duration: "5 Days"
        }
    ];

    const filteredDestinations = destinations.filter(dest =>
        (selectedCategory === 'all' || dest.category === selectedCategory) &&
        dest.price <= priceRange
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <div className="w-full md:w-64 flex-shrink-0 space-y-8">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm sticky top-24">
                            <div className="flex items-center gap-2 mb-6 text-gray-900 dark:text-gray-100 font-bold text-lg border-b border-gray-100 dark:border-gray-700 pb-4">
                                <FiFilter /> Filters
                            </div>

                            {/* Category Filter */}
                            <div className="mb-8">
                                <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-4 text-sm uppercase tracking-wide">Categories</h3>
                                <div className="space-y-3">
                                    {['All', 'Beach', 'Mountain', 'City', 'Nature'].map((cat) => (
                                        <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                                            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedCategory === (cat === 'All' ? 'all' : cat)
                                                ? 'bg-primary-600 border-primary-600 text-white'
                                                : 'border-gray-300 dark:border-gray-600 group-hover:border-primary-500'
                                                }`}>
                                                {selectedCategory === (cat === 'All' ? 'all' : cat) && <FiSearch className="w-3 h-3" />}
                                            </div>
                                            <input
                                                type="radio"
                                                name="category"
                                                className="hidden"
                                                checked={selectedCategory === (cat === 'All' ? 'all' : cat)}
                                                onChange={() => setSelectedCategory(cat === 'All' ? 'all' : cat)}
                                            />
                                            <span className={`text-sm ${selectedCategory === (cat === 'All' ? 'all' : cat)
                                                ? 'text-primary-600 font-medium'
                                                : 'text-gray-600 dark:text-gray-400'
                                                }`}>{cat}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Price Range */}
                            <div>
                                <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-4 text-sm uppercase tracking-wide">Max Price</h3>
                                <div className="px-2">
                                    <input
                                        type="range"
                                        min="500"
                                        max="3000"
                                        step="100"
                                        value={priceRange}
                                        onChange={(e) => setPriceRange(Number(e.target.value))}
                                        className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary-600"
                                    />
                                    <div className="flex justify-between mt-2 text-sm text-gray-500">
                                        <span>$500</span>
                                        <span className="font-medium text-primary-600">${priceRange}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Header & Controls */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                    Explore Destinations
                                    <span className="text-sm font-normal text-gray-500 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">{filteredDestinations.length} places</span>
                                </h1>
                                <p className="text-gray-500 dark:text-gray-400 mt-1">Find your perfect getaway from our curated list.</p>
                            </div>

                            <div className="flex items-center gap-2 bg-white dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                                >
                                    <FiList className="w-5 h-5 transform rotate-90" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                                >
                                    <FiList className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Results Grid */}
                        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                            {filteredDestinations.map((dest) => (
                                <motion.div
                                    key={dest.id}
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className={`bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer ${viewMode === 'list' ? 'flex flex-col md:flex-row h-auto md:h-56' : ''}`}
                                >
                                    {/* Image */}
                                    <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-full md:w-72 h-48 md:h-full' : 'h-56'}`}>
                                        <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold shadow-sm">
                                            {dest.category}
                                        </div>
                                        <img
                                            src={dest.image}
                                            alt={dest.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>

                                    {/* Content */}
                                    <div className="p-5 flex flex-col justify-between flex-1">
                                        <div>
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">{dest.name}</h3>
                                                <div className="flex items-center gap-1 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md">
                                                    <FiStar className="text-yellow-400 fill-current" /> {dest.rating}
                                                </div>
                                            </div>
                                            <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-4">
                                                <FiMapPin className="w-4 h-4 mr-1 stroke-[2.5px]" /> {dest.location}
                                                <span className="mx-2">•</span>
                                                <span className="text-gray-400">{dest.duration}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between mt-4 md:mt-0 pt-4 border-t border-gray-100 dark:border-gray-700">
                                            <div className="flex flex-col">
                                                <span className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Total Price</span>
                                                <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                                                    ${dest.price}
                                                </span>
                                            </div>
                                            <button className="px-5 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-bold rounded-xl hover:bg-primary-600 dark:hover:bg-gray-200 transition-colors shadow-lg shadow-gray-200 dark:shadow-none">
                                                View Deal
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {filteredDestinations.length === 0 && (
                            <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border border-dashed border-gray-300 dark:border-gray-700">
                                <div className="w-20 h-20 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                                    <FiSearch className="w-10 h-10" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">No destinations found</h3>
                                <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                                    Try adjusting your filters or search criteria to find what you're looking for.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Explore;
