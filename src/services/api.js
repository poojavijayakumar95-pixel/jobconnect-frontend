import axios from 'axios';

// Create an Axios instance with your Spring Boot base URL
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// Add a request interceptor
api.interceptors.request.use(
    (config) => {
        // Look for the token in localStorage
        const token = localStorage.getItem('jwt');
        
        // If the token exists, attach it to the Authorization header
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;