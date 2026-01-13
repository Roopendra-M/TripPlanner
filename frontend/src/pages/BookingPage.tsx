import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Destination } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

interface FamilyMember {
    name: string;
    age: number;
    relation: string;
}

const BookingPage: React.FC = () => {
    const { destinationId } = useParams<{ destinationId: string }>();
    const navigate = useNavigate();
    const [destination, setDestination] = useState<Destination | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Form state
    const [travelDate, setTravelDate] = useState('');
    const [travelers, setTravelers] = useState(1);
    const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
    const [addOns, setAddOns] = useState({
        extraLuggage: false,
        travelInsurance: false,
        airportTransfer: false,
        premiumMeals: false
    });
    const [specialRequests, setSpecialRequests] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (destinationId) {
            fetchDestination();
        }
    }, [destinationId]);

    const fetchDestination = async () => {
        try {
            const response = await api.get(`/api/destinations/${destinationId}`);
            setDestination(response.data);
        } catch (error) {
            console.error('Error fetching destination:', error);
            setError('Failed to load destination details');
        } finally {
            setLoading(false);
        }
    };

    const addFamilyMember = () => {
        if (familyMembers.length < travelers - 1) {
            setFamilyMembers([...familyMembers, { name: '', age: 0, relation: '' }]);
        }
    };

    const removeFamilyMember = (index: number) => {
        setFamilyMembers(familyMembers.filter((_, i) => i !== index));
    };

    const updateFamilyMember = (index: number, field: keyof FamilyMember, value: string | number) => {
        const updated = [...familyMembers];
        updated[index] = { ...updated[index], [field]: value };
        setFamilyMembers(updated);
    };

    const calculateAddOnsCost = () => {
        let cost = 0;
        if (addOns.extraLuggage) cost += 50;
        if (addOns.travelInsurance) cost += 100;
        if (addOns.airportTransfer) cost += 75;
        if (addOns.premiumMeals) cost += 150;
        return cost * travelers;
    };

    const calculateTotal = () => {
        if (!destination) return 0;
        const basePrice = destination.price * travelers;
        const addOnsTotal = calculateAddOnsCost();
        return basePrice + addOnsTotal;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!travelDate) {
            setError('Please select a travel date');
            return;
        }

        if (new Date(travelDate) < new Date()) {
            setError('Travel date must be in the future');
            return;
        }

        setSubmitting(true);

        try {
            const bookingData = {
                destination_id: destinationId,
                travel_date: travelDate,
                travelers,
                total_price: calculateTotal(),
                family_members: familyMembers,
                add_ons: addOns,
                special_requests: specialRequests
            };

            await api.post('/api/bookings', bookingData);
            navigate('/my-bookings');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Booking failed. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!destination) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">❌</div>
                    <h2 className="text-3xl font-bold mb-4">Destination Not Found</h2>
                </div>
            </div>
        );
    }

    const minDate = new Date();
    minDate.setDate(minDate.getDate() + 1);
    const minDateString = minDate.toISOString().split('T')[0];

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-5xl font-bold mb-4">Complete Your Booking</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        You're just a few steps away from your dream vacation!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Booking Form */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Error Message */}
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600"
                                >
                                    ⚠️ {error}
                                </motion.div>
                            )}

                            {/* Travel Details */}
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-2xl font-bold mb-6">📅 Travel Details</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block mb-2 font-medium">Travel Date</label>
                                        <input
                                            type="date"
                                            value={travelDate}
                                            onChange={(e) => setTravelDate(e.target.value)}
                                            min={minDateString}
                                            required
                                            className="input-field"
                                        />
                                    </div>

                                    <div>
                                        <label className="block mb-2 font-medium">Number of Travelers</label>
                                        <select
                                            value={travelers}
                                            onChange={(e) => {
                                                const newCount = parseInt(e.target.value);
                                                setTravelers(newCount);
                                                // Adjust family members array
                                                if (familyMembers.length > newCount - 1) {
                                                    setFamilyMembers(familyMembers.slice(0, newCount - 1));
                                                }
                                            }}
                                            className="input-field"
                                        >
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                                <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Family Members */}
                            {travelers > 1 && (
                                <div className="glass-card p-6 rounded-2xl">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-2xl font-bold">👨‍👩‍👧‍👦 Family Members</h3>
                                        {familyMembers.length < travelers - 1 && (
                                            <button
                                                type="button"
                                                onClick={addFamilyMember}
                                                className="btn-secondary px-4 py-2 rounded-lg"
                                            >
                                                ➕ Add Member
                                            </button>
                                        )}
                                    </div>

                                    {familyMembers.length === 0 ? (
                                        <div className="text-center py-8" style={{ color: 'var(--text-tertiary)' }}>
                                            <p>Add family members traveling with you (optional)</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {familyMembers.map((member, index) => (
                                                <div key={index} className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                                                    <div className="flex justify-between items-center mb-4">
                                                        <h4 className="font-semibold">Member {index + 1}</h4>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeFamilyMember(index)}
                                                            className="text-red-500 hover:text-red-600"
                                                        >
                                                            🗑️ Remove
                                                        </button>
                                                    </div>
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                        <input
                                                            type="text"
                                                            placeholder="Full Name"
                                                            value={member.name}
                                                            onChange={(e) => updateFamilyMember(index, 'name', e.target.value)}
                                                            className="input-field"
                                                            required
                                                        />
                                                        <input
                                                            type="number"
                                                            placeholder="Age"
                                                            value={member.age || ''}
                                                            onChange={(e) => updateFamilyMember(index, 'age', parseInt(e.target.value))}
                                                            className="input-field"
                                                            min="0"
                                                            max="120"
                                                            required
                                                        />
                                                        <select
                                                            value={member.relation}
                                                            onChange={(e) => updateFamilyMember(index, 'relation', e.target.value)}
                                                            className="input-field"
                                                            required
                                                        >
                                                            <option value="">Relation</option>
                                                            <option value="spouse">Spouse</option>
                                                            <option value="child">Child</option>
                                                            <option value="parent">Parent</option>
                                                            <option value="sibling">Sibling</option>
                                                            <option value="friend">Friend</option>
                                                            <option value="other">Other</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Add-ons */}
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-2xl font-bold mb-6">✨ Enhance Your Experience</h3>

                                <div className="space-y-4">
                                    {[
                                        { key: 'extraLuggage', label: 'Extra Luggage', price: 50, icon: '🧳' },
                                        { key: 'travelInsurance', label: 'Travel Insurance', price: 100, icon: '🛡️' },
                                        { key: 'airportTransfer', label: 'Airport Transfer', price: 75, icon: '🚗' },
                                        { key: 'premiumMeals', label: 'Premium Meals', price: 150, icon: '🍽️' }
                                    ].map(addon => (
                                        <label
                                            key={addon.key}
                                            className="flex items-center justify-between p-4 rounded-xl cursor-pointer hover-lift"
                                            style={{ background: 'var(--bg-secondary)' }}
                                        >
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={addOns[addon.key as keyof typeof addOns]}
                                                    onChange={(e) => setAddOns({ ...addOns, [addon.key]: e.target.checked })}
                                                    className="w-5 h-5 rounded"
                                                />
                                                <span className="text-2xl">{addon.icon}</span>
                                                <span className="font-semibold">{addon.label}</span>
                                            </div>
                                            <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                                                +${addon.price}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Special Requests */}
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-2xl font-bold mb-6">💬 Special Requests</h3>
                                <textarea
                                    value={specialRequests}
                                    onChange={(e) => setSpecialRequests(e.target.value)}
                                    placeholder="Any special requirements or requests? (dietary restrictions, accessibility needs, etc.)"
                                    rows={4}
                                    className="input-field resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full btn-primary py-4 rounded-xl text-lg font-semibold disabled:opacity-50"
                            >
                                {submitting ? (
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="loading-spinner w-5 h-5 border-2" />
                                        <span>Processing...</span>
                                    </div>
                                ) : (
                                    '🎉 Confirm Booking'
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Booking Summary - Sticky */}
                    <div className="lg:col-span-1">
                        <div className="glass-card rounded-2xl p-6 sticky top-24">
                            <h3 className="text-2xl font-bold mb-6">📋 Booking Summary</h3>

                            {/* Destination Info */}
                            <div className="mb-6">
                                <img
                                    src={destination.images[0]}
                                    alt={destination.name}
                                    className="w-full h-40 object-cover rounded-xl mb-4"
                                />
                                <h4 className="text-xl font-bold mb-2">{destination.name}</h4>
                                <p style={{ color: 'var(--text-secondary)' }}>📍 {destination.location}</p>
                            </div>

                            {/* Price Breakdown */}
                            <div className="space-y-3 mb-6 pb-6 border-b" style={{ borderColor: 'var(--border-primary)' }}>
                                <div className="flex justify-between">
                                    <span style={{ color: 'var(--text-secondary)' }}>Base Price × {travelers}</span>
                                    <span className="font-semibold">${destination.price * travelers}</span>
                                </div>

                                {Object.entries(addOns).map(([key, value]) => {
                                    if (!value) return null;
                                    const prices: any = { extraLuggage: 50, travelInsurance: 100, airportTransfer: 75, premiumMeals: 150 };
                                    const labels: any = { extraLuggage: 'Extra Luggage', travelInsurance: 'Travel Insurance', airportTransfer: 'Airport Transfer', premiumMeals: 'Premium Meals' };
                                    return (
                                        <div key={key} className="flex justify-between">
                                            <span style={{ color: 'var(--text-secondary)' }}>{labels[key]}</span>
                                            <span className="font-semibold">${prices[key] * travelers}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Total */}
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-xl font-bold">Total</span>
                                <span className="text-3xl font-bold" style={{ color: 'var(--accent-primary)' }}>
                                    ${calculateTotal()}
                                </span>
                            </div>

                            {/* Info */}
                            <div className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                    💳 Payment will be processed securely after confirmation
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
