import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const JobSearch = () => {
    const { user, logout } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    
    // Search states
    const [keyword, setKeyword] = useState('');
    const [location, setLocation] = useState('');
    
    // Feedback state
    const [message, setMessage] = useState({ text: '', type: '' });

    // Load all jobs when the page first opens
    useEffect(() => {
        fetchJobs();
    }, []);

    // Function to fetch jobs from the backend (with optional search params)
    const fetchJobs = async (searchKeyword = '', searchLocation = '') => {
        try {
            const response = await api.get('/jobs/search', {
                params: {
                    keyword: searchKeyword || null,
                    location: searchLocation || null
                }
            });
            setJobs(response.data);
        } catch (error) {
            console.error("Error fetching jobs", error);
        }
    };

    // Handle the search form submission
    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs(keyword, location);
    };

    // Handle applying for a job
    const handleApply = async (jobId) => {
        setMessage({ text: '', type: '' }); // Clear old messages
        
        try {
            // Note: Our backend expects jobId and seekerId as Query Parameters
            await api.post('/applications/apply', null, {
                params: {
                    jobId: jobId,
                    seekerId: user.id
                }
            });
            
            setMessage({ text: 'Application submitted successfully!', type: 'success' });
        } catch (error) {
            // Catch the 400 Bad Request if they already applied
            if (error.response && error.response.status === 400) {
                setMessage({ text: error.response.data, type: 'error' });
            } else {
                setMessage({ text: 'Failed to submit application.', type: 'error' });
            }
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
            
            {/* Header section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
                <h2>Find Your Dream Job</h2>
                <button onClick={logout} style={{ padding: '8px 16px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Logout
                </button>
            </div>

            {/* Search Bar */}
            <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '15px' }}>
                    <input 
                        type="text" 
                        placeholder="Job title or keyword..." 
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        style={{ flex: '1', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <input 
                        type="text" 
                        placeholder="Location..." 
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        style={{ flex: '1', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <button type="submit" style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                        Search
                    </button>
                    <button type="button" onClick={() => { setKeyword(''); setLocation(''); fetchJobs(); }} style={{ padding: '10px 20px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Clear
                    </button>
                </form>
            </div>

            {/* Success/Error Message Display */}
            {message.text && (
                <div style={{ marginTop: '20px', padding: '15px', borderRadius: '4px', background: message.type === 'success' ? '#d4edda' : '#f8d7da', color: message.type === 'success' ? '#155724' : '#721c24' }}>
                    {message.text}
                </div>
            )}

            {/* Job Listings */}
            <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {jobs.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#666', fontSize: '18px' }}>No jobs found matching your criteria.</p>
                ) : (
                    jobs.map((job) => (
                        <div key={job.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <div style={{ flex: '1' }}>
                                <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{job.title}</h3>
                                <p style={{ margin: '0 0 10px 0', color: '#555', lineHeight: '1.5' }}>{job.description}</p>
                                <div style={{ display: 'flex', gap: '20px', color: '#777', fontSize: '14px' }}>
                                    <span>📍 <strong>Location:</strong> {job.location}</span>
                                    {job.salary && <span>💰 <strong>Salary:</strong> ${job.salary}</span>}
                                    <span>⏳ <strong>Deadline:</strong> {job.deadline}</span>
                                </div>
                            </div>
                            
                            <div style={{ marginLeft: '20px' }}>
                                <button 
                                    onClick={() => handleApply(job.id)}
                                    style={{ padding: '12px 24px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', transition: 'background 0.3s' }}
                                    onMouseOver={(e) => e.target.style.background = '#218838'}
                                    onMouseOut={(e) => e.target.style.background = '#28a745'}
                                >
                                    Apply Now
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
            
        </div>
    );
};

export default JobSearch;