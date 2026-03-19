import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import EmployerDashboard from './pages/EmployerDashboard';
import JobSearch from './pages/JobSearch';

// 1. The Protected Route "Bouncer" Component
const ProtectedRoute = ({ children, allowedRole }) => {
    const { user } = useContext(AuthContext);

    // If the user is not logged in at all, redirect to Login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // If the route requires a specific role and the user doesn't match it
    if (allowedRole && user.role !== allowedRole) {
        // Redirect them back to their appropriate home page
        return user.role === 'ROLE_EMPLOYER' 
            ? <Navigate to="/employer-dashboard" replace /> 
            : <Navigate to="/jobs" replace />;
    }

    // If they pass the checks, render the component they asked for!
    return children;
};

// 2. Placeholder Pages (We will build these out properly later)




// 3. The Main App Component
const App = () => {
    return (
        // Wrap everything in the AuthProvider so global state is accessible anywhere
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Protected Employer Routes */}
                    <Route 
                        path="/employer-dashboard" 
                        element={
                            <ProtectedRoute allowedRole="ROLE_EMPLOYER">
                                <EmployerDashboard />
                            </ProtectedRoute>
                        } 
                    />

                    {/* Protected Job Seeker Routes */}
                    <Route 
                        path="/jobs" 
                        element={
                            <ProtectedRoute allowedRole="ROLE_JOB_SEEKER">
                                <JobSearch />
                            </ProtectedRoute>
                        } 
                    />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
};

export default App;