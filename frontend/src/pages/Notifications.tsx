import React from 'react';
import { motion } from 'framer-motion';

const Notifications: React.FC = () => {
    const notifications = [
        {
            id: 1,
            type: 'booking',
            icon: '✅',
            title: 'Booking Confirmed',
            message: 'Your trip to Maldives has been confirmed!',
            time: '2 hours ago',
            read: false
        },
        {
            id: 2,
            type: 'reminder',
            icon: '⏰',
            title: 'Trip Reminder',
            message: 'Your trip to Swiss Alps starts in 5 days',
            time: '1 day ago',
            read: false
        },
        {
            id: 3,
            type: 'offer',
            icon: '🎉',
            title: 'Special Offer',
            message: '20% off on all beach destinations this month!',
            time: '3 days ago',
            read: true
        }
    ];

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-5xl font-bold mb-4">🔔 Notifications</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Stay updated with your bookings and special offers
                    </p>
                </motion.div>

                {/* Notification Filters */}
                <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
                    {['All', 'Bookings', 'Reminders', 'Offers', 'Updates'].map((filter, index) => (
                        <button
                            key={index}
                            className={`px-6 py-2 rounded-xl font-semibold whitespace-nowrap ${index === 0 ? 'btn-primary' : 'btn-secondary'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Notifications List */}
                <div className="space-y-4">
                    {notifications.map((notification, index) => (
                        <motion.div
                            key={notification.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`glass-card p-6 rounded-2xl hover-lift cursor-pointer ${!notification.read ? 'border-l-4' : ''
                                }`}
                            style={{
                                borderColor: !notification.read ? 'var(--accent-primary)' : 'transparent'
                            }}
                        >
                            <div className="flex gap-4">
                                <div className="text-4xl flex-shrink-0">{notification.icon}</div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold">{notification.title}</h3>
                                        {!notification.read && (
                                            <span className="w-3 h-3 rounded-full" style={{ background: 'var(--accent-primary)' }} />
                                        )}
                                    </div>
                                    <p className="mb-2" style={{ color: 'var(--text-secondary)' }}>
                                        {notification.message}
                                    </p>
                                    <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                        {notification.time}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Mark All as Read */}
                <div className="mt-8 text-center">
                    <button className="btn-secondary px-8 py-3 rounded-xl">
                        ✓ Mark All as Read
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Notifications;
