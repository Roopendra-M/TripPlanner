import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import { motion } from 'framer-motion';
import { FiSearch, FiMapPin, FiCalendar, FiUsers, FiArrowRight, FiStar, FiHeart } from 'react-icons/fi';
import landingHero from '../assets/landing_hero.png';
import mountainDest from '../assets/mountain_destination_1768289294373.png';
import beachDest from '../assets/beach_destination_1768289272404.png';
import cityDest from '../assets/city_destination_1768289323056.png';

const Landing: React.FC = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        fade: true,
        cssEase: 'linear',
        pauseOnHover: false
    };

    const heroSlides = [
        {
            id: 1,
            image: landingHero, // Using local asset
            title: "Discover Your Next Adventure",
            subtitle: "Explore the world's most breathtaking destinations with TripPlanner."
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop", // Swiss Alps
            title: "Experience the Beauty of Nature",
            subtitle: "From majestic mountains to serene lakes, find your peace."
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop", // Beach
            title: "Relax on Pristine Beaches",
            subtitle: "Unwind on the world's best shores with crystal clear waters."
        }
    ];

    const popularDestinations = [
        {
            id: 1,
            name: "Swiss Alps",
            location: "Switzerland",
            price: "$1,200",
            rating: 4.9,
            image: mountainDest
        },
        {
            id: 2,
            name: "Bali Paradise",
            location: "Indonesia",
            price: "$800",
            rating: 4.8,
            image: beachDest
        },
        {
            id: 3,
            name: "Tokyo City",
            location: "Japan",
            price: "$1,500",
            rating: 4.7,
            image: cityDest
        }
    ];

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('/explore');
    };

    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen font-sans">
            {/* Hero Section with Slider */}
            <section className="relative h-[600px] md:h-[700px] overflow-hidden">
                <Slider {...sliderSettings} className="h-full">
                    {heroSlides.map((slide) => (
                        <div key={slide.id} className="relative h-[600px] md:h-[700px]">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] hover:scale-105"
                                style={{ backgroundImage: `url(${slide.image})` }}
                            />
                            <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                                <motion.h1
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8 }}
                                    className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg max-w-4xl leading-tight"
                                >
                                    {slide.title}
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl drop-shadow-md"
                                >
                                    {slide.subtitle}
                                </motion.p>
                            </div>
                        </div>
                    ))}
                </Slider>

                {/* Overlapping Search Bar */}
                <div className="absolute bottom-[-3rem] md:bottom-[-2rem] left-0 right-0 px-4 z-20">
                    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-full shadow-2xl p-2 md:p-3 flex flex-col md:flex-row items-center gap-2 border border-gray-100 dark:border-gray-700">
                        <div className="flex-1 w-full md:w-auto flex items-center gap-3 px-4 py-3 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700">
                            <FiMapPin className="text-gray-400 w-5 h-5 flex-shrink-0" />
                            <div className="w-full">
                                <label className="block text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">Location</label>
                                <input
                                    type="text"
                                    placeholder="Where are you going?"
                                    className="w-full bg-transparent text-gray-700 dark:text-gray-300 placeholder-gray-400 focus:outline-none text-sm"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex-1 w-full md:w-auto flex items-center gap-3 px-4 py-3 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700">
                            <FiCalendar className="text-gray-400 w-5 h-5 flex-shrink-0" />
                            <div className="w-full">
                                <label className="block text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">Dates</label>
                                <input
                                    type="text"
                                    placeholder="Add dates"
                                    className="w-full bg-transparent text-gray-700 dark:text-gray-300 placeholder-gray-400 focus:outline-none text-sm"
                                />
                            </div>
                        </div>
                        <div className="flex-1 w-full md:w-auto flex items-center gap-3 px-4 py-3">
                            <FiUsers className="text-gray-400 w-5 h-5 flex-shrink-0" />
                            <div className="w-full">
                                <label className="block text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">Guests</label>
                                <input
                                    type="text"
                                    placeholder="Add guests"
                                    className="w-full bg-transparent text-gray-700 dark:text-gray-300 placeholder-gray-400 focus:outline-none text-sm"
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleSearch}
                            className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 w-full md:w-auto flex justify-center"
                        >
                            <FiSearch className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 px-4 bg-gray-50 dark:bg-gray-800">
                <div className="max-w-7xl mx-auto pt-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">Why Choose TripPlanner?</h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">We make travel planning effortless, personalized, and exciting for everyone.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: FiMapPin, title: "Curated Destinations", desc: "Hand-picked locations verified for quality and experience." },
                            { icon: FiCalendar, title: "Smart Scheduling", desc: "AI-powered itineraries that optimize your travel time." },
                            { icon: FiHeart, title: "Personalized for You", desc: "Recommendations based on your unique style and preferences." }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white dark:bg-gray-700 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400 mb-6">
                                    <feature.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{feature.title}</h3>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Popular Destinations */}
            <section className="py-24 px-4 bg-white dark:bg-gray-900">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Popular Destinations</h2>
                            <p className="text-gray-600 dark:text-gray-400">Top-rated spots loved by travelers like you.</p>
                        </div>
                        <Link to="/explore" className="hidden md:flex items-center text-primary-600 hover:text-primary-700 font-medium group">
                            Explore All <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {popularDestinations.map((dest) => (
                            <motion.div
                                key={dest.id}
                                whileHover={{ y: -5 }}
                                className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                                onClick={() => navigate(`/destination/${dest.id}`)}
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                                        <FiStar className="text-yellow-400 w-4 h-4 fill-current" />
                                        <span className="text-sm font-bold text-gray-800">{dest.rating}</span>
                                    </div>
                                    <div className="absolute top-4 left-4 p-2 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-white hover:text-red-500">
                                        <FiHeart className="w-5 h-5 transition-colors" />
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">{dest.name}</h3>
                                    <div className="flex items-center text-gray-500 dark:text-gray-400 mb-4 text-sm">
                                        <FiMapPin className="w-4 h-4 mr-1" /> {dest.location}
                                    </div>
                                    <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-4">
                                        <div>
                                            <span className="text-xs text-gray-500 block uppercase tracking-wide">Starting from</span>
                                            <span className="text-xl font-bold text-primary-600 dark:text-primary-400">{dest.price}</span>
                                        </div>
                                        <button className="px-4 py-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg text-sm font-medium group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                            Details
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="mt-12 text-center md:hidden">
                        <Link to="/explore" className="inline-flex items-center text-primary-600 font-medium">
                            Explore All <FiArrowRight className="ml-2" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-24 px-4 bg-primary-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary-600 opacity-90" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" /> {/* Subtle pattern */}

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Start Your Journey Today</h2>
                    <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
                        Join 50,000+ travelers planning their perfect trip. Get exclusive deals and travel inspiration.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-1 px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
                        />
                        <button className="px-8 py-4 bg-white text-primary-600 font-bold rounded-xl shadow-xl hover:bg-gray-50 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
