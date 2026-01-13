import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import {
    FiHome, FiMap, FiHeart, FiBriefcase, FiBell, FiHelpCircle,
    FiLogOut, FiSettings, FiUsers, FiCalendar, FiMenu, FiX, FiUser
} from 'react-icons/fi';
import { MdDashboard, MdTravelExplore } from 'react-icons/md';

const Navbar: React.FC = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const NavLink = ({ to, icon: Icon, children }: { to: string; icon: any; children: React.ReactNode }) => (
        <Link
            to={to}
            className="flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        >
            <Icon className="w-4 h-4" />
            <span>{children}</span>
        </Link>
    );

    return (
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Brand */}
                    <Link to={user ? (isAdmin ? "/admin/dashboard" : "/") : "/landing"} className="flex items-center gap-2 group">
                        <div className="p-2 bg-primary-600 rounded-lg text-white group-hover:bg-primary-700 transition-colors">
                            <MdTravelExplore className="w-6 h-6" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">
                            TripPlanner
                        </span>
                        {isAdmin && (
                            <span className="px-2 py-0.5 text-xs font-semibold bg-red-100 text-red-600 rounded-full border border-red-200">
                                Admin
                            </span>
                        )}
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {user ? (
                            isAdmin ? (
                                <>
                                    <NavLink to="/admin/dashboard" icon={MdDashboard}>Dashboard</NavLink>
                                    <NavLink to="/admin/destinations" icon={FiMap}>Destinations</NavLink>
                                    <NavLink to="/admin/bookings" icon={FiCalendar}>Bookings</NavLink>
                                    <NavLink to="/admin/users" icon={FiUsers}>Users</NavLink>
                                </>
                            ) : (
                                <>
                                    <NavLink to="/" icon={FiHome}>Home</NavLink>
                                    <NavLink to="/explore" icon={FiMap}>Explore</NavLink>
                                    <NavLink to="/wishlist" icon={FiHeart}>Saved</NavLink>
                                    <NavLink to="/my-bookings" icon={FiBriefcase}>Trips</NavLink>
                                </>
                            )
                        ) : (
                            <>
                                <NavLink to="/landing" icon={FiHome}>Home</NavLink>
                                <NavLink to="/explore" icon={FiMap}>Explore</NavLink>
                            </>
                        )}
                    </div>

                    {/* Right Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <ThemeToggle />

                        {user ? (
                            <div className="flex items-center gap-3 pl-3 border-l border-gray-200 dark:border-gray-700">
                                <Link to="/notifications" className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative">
                                    <FiBell className="w-5 h-5" />
                                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900" />
                                </Link>

                                <div className="flex items-center gap-3">
                                    <div className="text-right hidden lg:block">
                                        <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                            {user.full_name}
                                        </div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                                            {isAdmin ? 'Administrator' : 'Traveler'}
                                        </div>
                                    </div>

                                    <div className="relative group">
                                        <button className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center border border-gray-200 dark:border-gray-700 overflow-hidden">
                                            {user.avatar ? (
                                                <img src={user.avatar} alt={user.full_name} className="h-full w-full object-cover" />
                                            ) : (
                                                <FiUser className="w-5 h-5 text-gray-500" />
                                            )}
                                        </button>

                                        {/* Dropdown */}
                                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right z-50">
                                            <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                                                <FiSettings className="w-4 h-4" /> Settings
                                            </Link>
                                            <Link to="/help" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                                                <FiHelpCircle className="w-4 h-4" /> Help Center
                                            </Link>
                                            <div className="h-px bg-gray-200 dark:bg-gray-700 my-1" />
                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                            >
                                                <FiLogOut className="w-4 h-4" /> Sign Out
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                                    Log In
                                </Link>
                                <Link to="/register" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-full shadow-lg shadow-primary-600/20 transition-all hover:scale-105 active:scale-95">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <ThemeToggle />
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 -mr-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                        >
                            {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
                    >
                        <div className="px-4 py-6 space-y-4">
                            {user ? (
                                <>
                                    <div className="flex items-center gap-3 px-2 mb-6">
                                        <div className="h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                                            <span className="font-bold text-lg">{user.full_name[0]}</span>
                                        </div>
                                        <div>
                                            <div className="font-semibold text-gray-900 dark:text-gray-100">{user.full_name}</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">{user.email}</div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        {isAdmin ? (
                                            <>
                                                <NavLink to="/admin/dashboard" icon={MdDashboard}>Dashboard</NavLink>
                                                <NavLink to="/admin/destinations" icon={FiMap}>Destinations</NavLink>
                                                <NavLink to="/admin/bookings" icon={FiCalendar}>Bookings</NavLink>
                                                <NavLink to="/admin/users" icon={FiUsers}>Users</NavLink>
                                            </>
                                        ) : (
                                            <>
                                                <NavLink to="/" icon={FiHome}>Home</NavLink>
                                                <NavLink to="/explore" icon={FiMap}>Explore</NavLink>
                                                <NavLink to="/wishlist" icon={FiHeart}>Saved</NavLink>
                                                <NavLink to="/my-bookings" icon={FiBriefcase}>Trips</NavLink>
                                            </>
                                        )}
                                        <NavLink to="/notifications" icon={FiBell}>Alerts</NavLink>
                                        <NavLink to="/profile" icon={FiSettings}>Settings</NavLink>
                                    </div>
                                    <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800">
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/10 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20"
                                        >
                                            <FiLogOut className="w-4 h-4" /> Sign Out
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <div className="grid gap-3">
                                    <Link to="/login" className="w-full px-4 py-2.5 text-center text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 rounded-lg">
                                        Log In
                                    </Link>
                                    <Link to="/register" className="w-full px-4 py-2.5 text-center text-sm font-medium text-white bg-primary-600 rounded-lg shadow-lg shadow-primary-600/20">
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
