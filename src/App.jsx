import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import EmployerDashboard from './pages/EmployerDashboard';
import JobSearch from './pages/JobSearch';


const ProtectedRoute = ({ children, allowedRole }) => {
    const { user } = useContext(AuthContext);

    
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    
    if (allowedRole && user.role !== allowedRole) {
       
        return user.role === 'ROLE_EMPLOYER' 
            ? <Navigate to="/employer-dashboard" replace /> 
            : <Navigate to="/jobs" replace />;
    }

   
    return children;
};


const App = () => {
    return (
        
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