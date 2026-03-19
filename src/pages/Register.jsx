import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: 'JOB_SEEKER', // Default value
        phoneNumber: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // Match the fields expected by our Spring Boot AuthRequest DTO
            await api.post('/auth/register', formData);
            alert("Registration successful! Please log in.");
            navigate('/login');
        } catch (err) {
            setError(err.response?.data || 'Registration failed. Try a different email.');
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'sans-serif' }}>
            <h2>Create an Account</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required style={{ padding: '10px' }}/>
                <input type="password" name="password" placeholder="Password" onChange={handleChange} required style={{ padding: '10px' }}/>
                <input type="text" name="phoneNumber" placeholder="Phone Number (e.g., +1234567890)" onChange={handleChange} required style={{ padding: '10px' }}/>
                
                <select name="role" onChange={handleChange} style={{ padding: '10px' }}>
                    <option value="JOB_SEEKER">I am looking for a job</option>
                    <option value="EMPLOYER">I want to hire people</option>
                </select>

                <button type="submit" style={{ padding: '10px', background: '#28a745', color: 'white', border: 'none' }}>
                    Register
                </button>
            </form>
            <p>Already have an account? <a href="/login">Log in here</a></p>
        </div>
    );
};

export default Register;