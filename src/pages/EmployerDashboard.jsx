import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const EmployerDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
    
    // NEW STATE: Track which job's applications we are currently viewing
    const [selectedJob, setSelectedJob] = useState(null);
    const [applications, setApplications] = useState([]);
    
    const [newJob, setNewJob] = useState({
        title: '', description: '', location: '', salary: '', deadline: ''
    });

    useEffect(() => {
        fetchMyJobs();
    }, []);

    const fetchMyJobs = async () => {
        try {
            const response = await api.get(`/jobs/employer/${user.id}`);
            setJobs(response.data);
        } catch (error) {
            console.error("Error fetching jobs", error);
        }
    };

    // NEW FUNCTION: Fetch applications for a specific job
    const handleViewApplications = async (job) => {
        setSelectedJob(job);
        try {
            const response = await api.get(`/applications/job/${job.id}`);
            setApplications(response.data);
        } catch (error) {
            console.error("Error fetching applications", error);
        }
    };

    // NEW FUNCTION: Update application status (THIS TRIGGERS TWILIO SMS!)
    const handleUpdateStatus = async (applicationId, newStatus) => {
        try {
            // Send the PUT request to our Spring Boot backend
            await api.put(`/applications/${applicationId}/status?status=${newStatus}`);
            alert(`Application updated to ${newStatus}. An SMS has been sent to the applicant!`);
            
            // Refresh the applications list to show the new status
            const response = await api.get(`/applications/job/${selectedJob.id}`);
            setApplications(response.data);
        } catch (error) {
            console.error("Error updating status", error);
            alert("Failed to update status.");
        }
    };

    const handleInputChange = (e) => {
        setNewJob({ ...newJob, [e.target.name]: e.target.value });
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/jobs/create?employerId=${user.id}`, newJob);
            alert("Job posted successfully!");
            setNewJob({ title: '', description: '', location: '', salary: '', deadline: '' });
            fetchMyJobs();
        } catch (error) {
            console.error("Error posting job", error);
            alert("Failed to post job.");
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
                <h2>Employer Dashboard</h2>
                <button onClick={logout} style={{ padding: '8px 16px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Logout
                </button>
            </div>

            <div style={{ display: 'flex', gap: '40px', marginTop: '30px' }}>
                
                {/* LEFT SIDE: Create Job Form (Remains Unchanged) */}
                <div style={{ flex: '1', background: '#f9f9f9', padding: '20px', borderRadius: '8px', height: 'fit-content' }}>
                    <h3>Post a New Job</h3>
                    <form onSubmit={handlePostJob} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
                        <input type="text" name="title" placeholder="Job Title" value={newJob.title} onChange={handleInputChange} required style={{ padding: '10px' }}/>
                        <textarea name="description" placeholder="Job Description" value={newJob.description} onChange={handleInputChange} required style={{ padding: '10px', minHeight: '100px' }}/>
                        <input type="text" name="location" placeholder="Location" value={newJob.location} onChange={handleInputChange} required style={{ padding: '10px' }}/>
                        <input type="number" name="salary" placeholder="Salary (Optional)" value={newJob.salary} onChange={handleInputChange} style={{ padding: '10px' }}/>
                        <input type="date" name="deadline" value={newJob.deadline} onChange={handleInputChange} required style={{ padding: '10px' }}/>
                        
                        <button type="submit" style={{ padding: '10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                            Post Job
                        </button>
                    </form>
                </div>

                {/* RIGHT SIDE: Conditional Rendering */}
                <div style={{ flex: '1' }}>
                    
                    {/* View 1: List of Active Jobs */}
                    {!selectedJob && (
                        <>
                            <h3>Your Active Postings</h3>
                            {jobs.length === 0 ? (
                                <p style={{ color: '#666', marginTop: '15px' }}>You haven't posted any jobs yet.</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
                                    {jobs.map((job) => (
                                        <div key={job.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
                                            <h4 style={{ margin: '0 0 10px 0' }}>{job.title}</h4>
                                            <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}><strong>Location:</strong> {job.location}</p>
                                            <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}><strong>Deadline:</strong> {job.deadline}</p>
                                            
                                            {/* Button now triggers the handleViewApplications function */}
                                            <button 
                                                onClick={() => handleViewApplications(job)} 
                                                style={{ marginTop: '10px', padding: '6px 12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                            >
                                                View Applications
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}

                    {/* View 2: Applications for a Specific Job */}
                    {selectedJob && (
                        <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3>Applications for: {selectedJob.title}</h3>
                                <button 
                                    onClick={() => setSelectedJob(null)} 
                                    style={{ padding: '6px 12px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                    &larr; Back to Jobs
                                </button>
                            </div>
                            
                            {applications.length === 0 ? (
                                <p style={{ color: '#666', marginTop: '15px' }}>No one has applied to this job yet.</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
                                    {applications.map((app) => (
                                        <div key={app.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', background: app.status === 'HIRED' ? '#e8f5e9' : app.status === 'REJECTED' ? '#ffebee' : 'white' }}>
                                            <p style={{ margin: '0 0 5px 0' }}><strong>Applicant Email:</strong> {app.applicant.email}</p>
                                            <p style={{ margin: '0 0 5px 0' }}><strong>Phone:</strong> {app.applicant.phoneNumber}</p>
                                            <p style={{ margin: '0 0 5px 0' }}><strong>Applied On:</strong> {new Date(app.applicationDate).toLocaleDateString()}</p>
                                            <p style={{ margin: '0 0 10px 0' }}><strong>Current Status:</strong> <span style={{ fontWeight: 'bold' }}>{app.status}</span></p>
                                            
                                            {/* Action Buttons to trigger status updates */}
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <button 
                                                    onClick={() => handleUpdateStatus(app.id, 'HIRED')}
                                                    disabled={app.status === 'HIRED'}
                                                    style={{ padding: '6px 12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: app.status === 'HIRED' ? 'not-allowed' : 'pointer', opacity: app.status === 'HIRED' ? 0.5 : 1 }}
                                                >
                                                    Hire
                                                </button>
                                                <button 
                                                    onClick={() => handleUpdateStatus(app.id, 'REJECTED')}
                                                    disabled={app.status === 'REJECTED'}
                                                    style={{ padding: '6px 12px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: app.status === 'REJECTED' ? 'not-allowed' : 'pointer', opacity: app.status === 'REJECTED' ? 0.5 : 1 }}
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}

                </div>
            </div>
        </div>
    );
};

export default EmployerDashboard;