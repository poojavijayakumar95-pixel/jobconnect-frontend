import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const EmployerDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);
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
            console.error('Error fetching jobs', error);
        }
    };

    const handleViewApplications = async (job) => {
        setSelectedJob(job);
        try {
            const response = await api.get(`/applications/job/${job.id}`);
            setApplications(response.data);
        } catch (error) {
            console.error('Error fetching applications', error);
        }
    };

    const handleUpdateStatus = async (applicationId, newStatus) => {
        try {
            await api.put(`/applications/${applicationId}/status?status=${newStatus}`);
            alert(`Application updated to ${newStatus}. An SMS has been sent to the applicant!`);
            const response = await api.get(`/applications/job/${selectedJob.id}`);
            setApplications(response.data);
        } catch (error) {
            console.error('Error updating status', error);
            alert('Failed to update status.');
        }
    };

    const handleInputChange = (e) => {
        setNewJob({ ...newJob, [e.target.name]: e.target.value });
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/jobs/create?employerId=${user.id}`, newJob);
            alert('Job posted successfully!');
            setNewJob({ title: '', description: '', location: '', salary: '', deadline: '' });
            fetchMyJobs();
        } catch (error) {
            console.error('Error posting job', error);
            alert('Failed to post job.');
        }
    };

    // Helper to get badge style based on status
    const getStatusVariant = (status) => {
        if (status === 'HIRED') return 'default';
        if (status === 'REJECTED') return 'destructive';
        return 'secondary';
    };

    // Helper to get card background based on status
    const getCardClass = (status) => {
        if (status === 'HIRED') return 'border-green-300 bg-green-50';
        if (status === 'REJECTED') return 'border-red-300 bg-red-50';
        return '';
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">

            {/* Header */}
            <div className="flex justify-between items-center pb-4">
                <h2 className="text-2xl font-bold">Employer Dashboard</h2>
                <Button variant="destructive" onClick={logout}>Logout</Button>
            </div>

            <Separator className="mb-8" />

            <div className="flex gap-8">

                {/* LEFT: Post a New Job */}
                <div className="w-80 shrink-0">
                    <Card>
                        <CardHeader>
                            <CardTitle>Post a New Job</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handlePostJob} className="space-y-4">
                                <div className="space-y-1">
                                    <Label htmlFor="title">Job Title</Label>
                                    <Input
                                        id="title"
                                        type="text"
                                        name="title"
                                        placeholder="e.g. Frontend Developer"
                                        value={newJob.title}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        name="description"
                                        placeholder="Job description..."
                                        value={newJob.description}
                                        onChange={handleInputChange}
                                        required
                                        className="min-h-[100px]"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label htmlFor="location">Location</Label>
                                    <Input
                                        id="location"
                                        type="text"
                                        name="location"
                                        placeholder="e.g. New York, NY"
                                        value={newJob.location}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label htmlFor="salary">Salary (Optional)</Label>
                                    <Input
                                        id="salary"
                                        type="number"
                                        name="salary"
                                        placeholder="e.g. 60000"
                                        value={newJob.salary}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="space-y-1">
                                    <Label htmlFor="deadline">Deadline</Label>
                                    <Input
                                        id="deadline"
                                        type="date"
                                        name="deadline"
                                        value={newJob.deadline}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <Button type="submit" className="w-full">
                                    Post Job
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* RIGHT: Job list or Applications */}
                <div className="flex-1">

                    {/* View 1: Active Job Postings */}
                    {!selectedJob && (
                        <>
                            <h3 className="text-xl font-semibold mb-4">Your Active Postings</h3>
                            {jobs.length === 0 ? (
                                <p className="text-muted-foreground">You haven't posted any jobs yet.</p>
                            ) : (
                                <div className="flex flex-col gap-4">
                                    {jobs.map((job) => (
                                        <Card key={job.id}>
                                            <CardContent className="p-5">
                                                <h4 className="font-semibold text-base mb-2">{job.title}</h4>
                                                <p className="text-sm text-muted-foreground mb-1">
                                                    <strong>Location:</strong> {job.location}
                                                </p>
                                                <p className="text-sm text-muted-foreground mb-3">
                                                    <strong>Deadline:</strong> {job.deadline}
                                                </p>
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleViewApplications(job)}
                                                >
                                                    View Applications
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </>
                    )}

                    {/* View 2: Applications for Selected Job */}
                    {selectedJob && (
                        <>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-semibold">
                                    Applications for: {selectedJob.title}
                                </h3>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => setSelectedJob(null)}
                                >
                                    ← Back to Jobs
                                </Button>
                            </div>

                            {applications.length === 0 ? (
                                <p className="text-muted-foreground">No one has applied to this job yet.</p>
                            ) : (
                                <div className="flex flex-col gap-4">
                                    {applications.map((app) => (
                                        <Card key={app.id} className={getCardClass(app.status)}>
                                            <CardContent className="p-5">
                                                <p className="text-sm mb-1">
                                                    <strong>Email:</strong> {app.applicant.email}
                                                </p>
                                                <p className="text-sm mb-1">
                                                    <strong>Phone:</strong> {app.applicant.phoneNumber}
                                                </p>
                                                <p className="text-sm mb-1">
                                                    <strong>Applied On:</strong>{' '}
                                                    {new Date(app.applicationDate).toLocaleDateString()}
                                                </p>
                                                <div className="flex items-center gap-2 mb-4">
                                                    <strong className="text-sm">Status:</strong>
                                                    <Badge variant={getStatusVariant(app.status)}>
                                                        {app.status}
                                                    </Badge>
                                                </div>

                                                <div className="flex gap-3">
                                                    <Button
                                                        size="sm"
                                                        onClick={() => handleUpdateStatus(app.id, 'HIRED')}
                                                        disabled={app.status === 'HIRED'}
                                                    >
                                                        Hire
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() => handleUpdateStatus(app.id, 'REJECTED')}
                                                        disabled={app.status === 'REJECTED'}
                                                    >
                                                        Reject
                                                    </Button>
                                                </div>
                                            </CardContent>
                                        </Card>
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