import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';


export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
    
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('jwt');
        const storedId = localStorage.getItem('userId'); 
        if (token && storedId) {
            try {
                const decoded = jwtDecode(token);
                if (decoded.exp * 1000 < Date.now()) {
                    logout();
                } else {
                   
                    setUser({ email: decoded.sub, role: decoded.role, id: storedId });
                }
            } catch (error) {
                logout();
            }
        }
    }, []);

    
    const login = (token, userId) => {
        localStorage.setItem('jwt', token); 
        localStorage.setItem('userId', userId); 
        
        const decoded = jwtDecode(token);   
        setUser({ email: decoded.sub, role: decoded.role, id: userId }); 
        return decoded.role; 
    };

    const logout = () => {
        localStorage.removeItem('jwt');
        localStorage.removeItem('userId'); 
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};