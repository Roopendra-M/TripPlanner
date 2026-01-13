import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Destination } from '../types';

interface DestinationCardProps {
    destination: Destination;
    viewMode?: 'grid' | 'list';
    index?: number;
}

const DestinationCard: React.FC<DestinationCardProps> = ({
    destination,
    viewMode = 'grid',
    index = 0
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
        >
            <Link to={`/destination/${destination._id}`}>
                {viewMode === 'grid' ? (
                    /* Grid View */
                    <div className="glass-card rounded-2xl overflow-hidden hover-lift h-full">
                        <div className="relative h-56">
                            <img
                                src={destination.images[0]}
                                alt={destination.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold shadow-lg"
                                style={{ color: 'var(--accent-primary)' }}
                            >
                                ${destination.price}
                            </div>
                            <div className="absolute top-4 left-4">
                                <span className="px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-sm rounded-full capitalize">
                                    {destination.category}
                                </span>
                            </div>
                            {destination.rating && (
                                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                                    <span>⭐</span>
                                    <span>{destination.rating}</span>
                                </div>
                            )}
                        </div>
                        <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>
                            <p className="mb-4 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                                {destination.description}
                            </p>
                            <div className="flex items-center justify-between text-sm flex-wrap gap-2">
                                <span style={{ color: 'var(--text-tertiary)' }}>
                                    📍 {destination.location}
                                </span>
                                <span style={{ color: 'var(--text-tertiary)' }}>
                                    ⏱️ {destination.duration} days
                                </span>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* List View */
                    <div className="glass-card rounded-2xl overflow-hidden hover-lift flex flex-col md:flex-row">
                        <div className="relative md:w-80 h-48 md:h-auto flex-shrink-0">
                            <img
                                src={destination.images[0]}
                                alt={destination.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 left-4">
                                <span className="px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-sm rounded-full capitalize">
                                    {destination.category}
                                </span>
                            </div>
                            {destination.rating && (
                                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                                    <span>⭐</span>
                                    <span>{destination.rating}</span>
                                </div>
                            )}
                        </div>
                        <div className="flex-1 p-6">
                            <div className="flex justify-between items-start mb-3 flex-wrap gap-4">
                                <h3 className="text-3xl font-bold">{destination.name}</h3>
                                <div className="text-right">
                                    <div className="text-3xl font-bold" style={{ color: 'var(--accent-primary)' }}>
                                        ${destination.price}
                                    </div>
                                    <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                                        per person
                                    </div>
                                </div>
                            </div>
                            <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                                {destination.description}
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm">
                                <span style={{ color: 'var(--text-tertiary)' }}>
                                    📍 {destination.location}
                                </span>
                                <span style={{ color: 'var(--text-tertiary)' }}>
                                    ⏱️ {destination.duration} days
                                </span>
                                {destination.rating && (
                                    <span style={{ color: 'var(--text-tertiary)' }}>
                                        ⭐ {destination.rating} / 5.0
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </Link>
        </motion.div>
    );
};

export default DestinationCard;
