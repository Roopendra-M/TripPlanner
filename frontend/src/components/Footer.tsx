import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="mt-20 py-12 px-4" style={{ background: 'var(--bg-tertiary)' }}>
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* About */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">✈️</span>
                            <h3 className="text-2xl font-bold">TripPlanner</h3>
                        </div>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Your trusted partner for unforgettable travel experiences around the world.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                                    Destinations
                                </Link>
                            </li>
                            <li>
                                <Link to="/my-bookings" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                                    My Bookings
                                </Link>
                            </li>
                            <li>
                                <Link to="/profile" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                                    Profile
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-bold mb-4 text-lg">Support</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                                    Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                                    FAQs
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>
                                    Privacy Policy
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Follow Us */}
                    <div>
                        <h4 className="font-bold mb-4 text-lg">Follow Us</h4>
                        <div className="flex gap-4 mb-4">
                            <a href="#" className="text-3xl hover:scale-110 transition-transform" title="Facebook">
                                📘
                            </a>
                            <a href="#" className="text-3xl hover:scale-110 transition-transform" title="Instagram">
                                📷
                            </a>
                            <a href="#" className="text-3xl hover:scale-110 transition-transform" title="Twitter">
                                🐦
                            </a>
                            <a href="#" className="text-3xl hover:scale-110 transition-transform" title="YouTube">
                                📺
                            </a>
                        </div>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            Stay updated with our latest destinations and offers!
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t pt-8 text-center" style={{ borderColor: 'var(--border-primary)' }}>
                    <p style={{ color: 'var(--text-tertiary)' }}>
                        &copy; {new Date().getFullYear()} TripPlanner. All rights reserved. Made with ❤️ for travelers.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
