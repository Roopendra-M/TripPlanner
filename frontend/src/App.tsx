import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';


// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import DestinationDetail from './pages/DestinationDetail';
import BookingPage from './pages/BookingPage';
import MyBookings from './pages/MyBookings';
import Profile from './pages/Profile';
import Wishlist from './pages/Wishlist';
import Explore from './pages/Explore';
import Notifications from './pages/Notifications';
import Help from './pages/Help';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import ManageDestinations from './pages/admin/ManageDestinations';
import ManageBookings from './pages/admin/ManageBookings';
import ManageUsers from './pages/admin/ManageUsers';

const App: React.FC = () => {
    return (
        <Router>
            <ThemeProvider>
                <AuthProvider>
                    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">

                        <Navbar />
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/landing" element={<Landing />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />

                            {/* Protected User Routes */}
                            <Route
                                path="/"
                                element={
                                    <ProtectedRoute>
                                        <Home />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/destination/:id"
                                element={
                                    <ProtectedRoute>
                                        <DestinationDetail />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/booking/:destinationId"
                                element={
                                    <ProtectedRoute>
                                        <BookingPage />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/my-bookings"
                                element={
                                    <ProtectedRoute>
                                        <MyBookings />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/profile"
                                element={
                                    <ProtectedRoute>
                                        <Profile />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/wishlist"
                                element={
                                    <ProtectedRoute>
                                        <Wishlist />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/explore"
                                element={
                                    <ProtectedRoute>
                                        <Explore />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/notifications"
                                element={
                                    <ProtectedRoute>
                                        <Notifications />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/help"
                                element={
                                    <ProtectedRoute>
                                        <Help />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Protected Admin Routes */}
                            <Route
                                path="/admin/dashboard"
                                element={
                                    <ProtectedRoute adminOnly>
                                        <AdminDashboard />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/admin/destinations"
                                element={
                                    <ProtectedRoute adminOnly>
                                        <ManageDestinations />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/admin/bookings"
                                element={
                                    <ProtectedRoute adminOnly>
                                        <ManageBookings />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/admin/users"
                                element={
                                    <ProtectedRoute adminOnly>
                                        <ManageUsers />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Catch all */}
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                        <Footer />
                    </div>
                </AuthProvider>
            </ThemeProvider>
        </Router>
    );
};

export default App;
