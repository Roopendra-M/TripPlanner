import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Help: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('general');
    const [searchTerm, setSearchTerm] = useState('');

    const categories = [
        { id: 'general', label: 'General', icon: '❓' },
        { id: 'booking', label: 'Booking', icon: '🎫' },
        { id: 'payment', label: 'Payment', icon: '💳' },
        { id: 'cancellation', label: 'Cancellation', icon: '❌' },
        { id: 'account', label: 'Account', icon: '👤' }
    ];

    const faqs = {
        general: [
            {
                question: 'How do I create an account?',
                answer: 'Click on the "Register" button in the top right corner, fill in your details, and you\'re all set!'
            },
            {
                question: 'Is my personal information secure?',
                answer: 'Yes! We use industry-standard encryption and security measures to protect your data.'
            }
        ],
        booking: [
            {
                question: 'How do I book a trip?',
                answer: 'Browse destinations, select your preferred one, choose your travel dates and number of travelers, then complete the booking form.'
            },
            {
                question: 'Can I add family members to my booking?',
                answer: 'Yes! During the booking process, you can add multiple family members with their details.'
            }
        ],
        payment: [
            {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, debit cards, and digital payment methods.'
            },
            {
                question: 'Is my payment information secure?',
                answer: 'Absolutely! All payments are processed through secure, encrypted channels.'
            }
        ],
        cancellation: [
            {
                question: 'What is your cancellation policy?',
                answer: 'You can cancel up to 7 days before your trip for a full refund. Cancellations within 7 days are subject to a 50% fee.'
            },
            {
                question: 'How do I cancel my booking?',
                answer: 'Go to "My Bookings", find your trip, and click the "Cancel Booking" button.'
            }
        ],
        account: [
            {
                question: 'How do I update my profile?',
                answer: 'Navigate to your Profile page, click "Edit Profile", make your changes, and save.'
            },
            {
                question: 'I forgot my password. What should I do?',
                answer: 'Click "Forgot Password" on the login page and follow the instructions to reset it.'
            }
        ]
    };

    const currentFaqs = faqs[activeCategory as keyof typeof faqs] || [];
    const filteredFaqs = currentFaqs.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-5xl font-bold mb-4">❓ Help & FAQ</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Find answers to common questions or contact our support team
                    </p>
                </motion.div>

                {/* Search */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8"
                >
                    <div className="relative max-w-2xl mx-auto">
                        <input
                            type="text"
                            placeholder="Search for help..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-6 py-4 pl-14 rounded-2xl input-field text-lg"
                        />
                        <div className="absolute left-5 top-1/2 transform -translate-y-1/2 text-2xl">
                            🔍
                        </div>
                    </div>
                </motion.div>

                {/* Categories */}
                <div className="flex gap-3 mb-8 overflow-x-auto pb-2 justify-center">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${activeCategory === category.id
                                    ? 'gradient-primary text-white shadow-lg'
                                    : 'btn-secondary'
                                }`}
                        >
                            <span className="mr-2">{category.icon}</span>
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* FAQs */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
                    {filteredFaqs.length === 0 ? (
                        <div className="lg:col-span-2 text-center py-12">
                            <div className="text-6xl mb-4">🔍</div>
                            <p style={{ color: 'var(--text-secondary)' }}>
                                No results found. Try a different search term.
                            </p>
                        </div>
                    ) : (
                        filteredFaqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-6 rounded-2xl"
                            >
                                <h3 className="text-xl font-bold mb-3 flex items-start gap-2">
                                    <span style={{ color: 'var(--accent-primary)' }}>Q:</span>
                                    <span>{faq.question}</span>
                                </h3>
                                <p style={{ color: 'var(--text-secondary)' }} className="pl-6">
                                    {faq.answer}
                                </p>
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Contact Support */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card p-8 rounded-2xl text-center"
                >
                    <h3 className="text-3xl font-bold mb-4">Still Need Help?</h3>
                    <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                        Our support team is here to assist you 24/7
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button className="btn-primary px-8 py-3 rounded-xl">
                            📧 Email Support
                        </button>
                        <button className="btn-secondary px-8 py-3 rounded-xl">
                            💬 Live Chat
                        </button>
                        <button className="btn-secondary px-8 py-3 rounded-xl">
                            📞 Call Us
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Help;
