import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

// 1. Create the Context
export const AuthContext = createContext();

// 2. Create the Provider Component
export const AuthProvider = ({ children }) => {
    // Add id to your state
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('jwt');
        const storedId = localStorage.getItem('userId'); // Get the ID
        
        if (token && storedId) {
            try {
                const decoded = jwtDecode(token);
                if (decoded.exp * 1000 < Date.now()) {
                    logout();
                } else {
                    // Include the ID in the user state
                    setUser({ email: decoded.sub, role: decoded.role, id: storedId });
                }
            } catch (error) {
                logout();
            }
        }
    }, []);

    // Update login to accept the new ID
    const login = (token, userId) => {
        localStorage.setItem('jwt', token); 
        localStorage.setItem('userId', userId); // Save ID to browser
        
        const decoded = jwtDecode(token);   
        setUser({ email: decoded.sub, role: decoded.role, id: userId }); 
        return decoded.role; 
    };

    const logout = () => {
        localStorage.removeItem('jwt');
        localStorage.removeItem('userId'); // Clear ID on logout
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};