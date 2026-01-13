import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../../services/api';
import { User } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';

const ManageUsers: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/api/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;

        try {
            await api.delete(`/api/users/${id}`);
            setUsers(users.filter(u => u._id !== id));
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Failed to delete user');
        }
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch =
            user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = !roleFilter || user.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const stats = {
        total: users.length,
        admins: users.filter(u => u.role === 'admin').length,
        users: users.filter(u => u.role === 'user').length,
        newThisMonth: users.filter(u => {
            const created = new Date(u.created_at);
            const now = new Date();
            return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
        }).length
    };

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-5xl font-bold mb-4">Manage Users</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        View and manage all registered users
                    </p>
                </motion.div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="glass-card p-6 rounded-xl text-center">
                        <div className="text-4xl mb-2">👥</div>
                        <div className="text-3xl font-bold">{stats.total}</div>
                        <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Total Users</div>
                    </div>
                    <div className="glass-card p-6 rounded-xl text-center">
                        <div className="text-4xl mb-2">👑</div>
                        <div className="text-3xl font-bold">{stats.admins}</div>
                        <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Admins</div>
                    </div>
                    <div className="glass-card p-6 rounded-xl text-center">
                        <div className="text-4xl mb-2">✈️</div>
                        <div className="text-3xl font-bold">{stats.users}</div>
                        <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Travelers</div>
                    </div>
                    <div className="glass-card p-6 rounded-xl text-center">
                        <div className="text-4xl mb-2">🆕</div>
                        <div className="text-3xl font-bold">{stats.newThisMonth}</div>
                        <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>New This Month</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="glass-card p-6 rounded-2xl mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-2 font-medium">🔍 Search</label>
                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input-field"
                            />
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">🎭 Role</label>
                            <select
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                                className="input-field"
                            >
                                <option value="">All Roles</option>
                                <option value="admin">Admin</option>
                                <option value="user">User</option>
                            </select>
                        </div>
                    </div>
                    <div className="mt-4 text-center">
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Showing <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                                {filteredUsers.length}
                            </span> of {users.length} users
                        </p>
                    </div>
                </div>

                {/* Users Grid */}
                {loading ? (
                    <LoadingSpinner />
                ) : filteredUsers.length === 0 ? (
                    <div className="glass-card p-12 rounded-2xl text-center">
                        <div className="text-6xl mb-4">👤</div>
                        <h3 className="text-2xl font-bold mb-2">No Users Found</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {searchTerm || roleFilter ? 'Try adjusting your filters' : 'No users registered yet'}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredUsers.map((user, index) => (
                            <motion.div
                                key={user._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="glass-card p-6 rounded-2xl hover-lift"
                            >
                                {/* Avatar */}
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                                        {user.full_name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-xl font-bold truncate">{user.full_name}</h3>
                                        <p className="text-sm truncate" style={{ color: 'var(--text-secondary)' }}>
                                            {user.email}
                                        </p>
                                    </div>
                                </div>

                                {/* Role Badge */}
                                <div className="mb-4">
                                    <span
                                        className="px-4 py-2 rounded-full text-sm font-semibold"
                                        style={{
                                            background: user.role === 'admin' ? 'var(--accent-warning)' : 'var(--accent-primary)',
                                            color: 'white'
                                        }}
                                    >
                                        {user.role === 'admin' ? '👑 Admin' : '✈️ Traveler'}
                                    </span>
                                </div>

                                {/* User Info */}
                                <div className="space-y-2 mb-4 p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                                    {user.phone && (
                                        <div className="flex items-center gap-2">
                                            <span>📱</span>
                                            <span className="text-sm">{user.phone}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-2">
                                        <span>📅</span>
                                        <span className="text-sm">
                                            Joined {new Date(user.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button className="flex-1 btn-secondary py-2 rounded-lg text-sm">
                                        ✏️ Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(user._id)}
                                        className="flex-1 py-2 rounded-lg text-sm font-semibold"
                                        style={{
                                            background: 'var(--accent-error)',
                                            color: 'white'
                                        }}
                                    >
                                        🗑️ Delete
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

export default ManageUsers;
