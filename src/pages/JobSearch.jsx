import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

const JobSearch = () => {
    const { user, logout } = useContext(AuthContext);
    const [jobs, setJobs] = useState([]);

    const [keyword, setKeyword] = useState('');
    const [location, setLocation] = useState('');

    const [message, setMessage] = useState({ text: '', type: '' });

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async (searchKeyword = '', searchLocation = '') => {
        try {
            const response = await api.get('/jobs/search', {
                params: {
                    keyword: searchKeyword || null,
                    location: searchLocation || null,
                },
            });
            setJobs(response.data);
        } catch (error) {
            console.error('Error fetching jobs', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs(keyword, location);
    };

    const handleApply = async (jobId) => {
        setMessage({ text: '', type: '' });

        try {
            await api.post('/applications/apply', null, {
                params: { jobId, seekerId: user.id },
            });
            setMessage({ text: 'Application submitted successfully!', type: 'success' });
        } catch (error) {
            if (error.response && error.response.status === 400) {
                setMessage({ text: error.response.data, type: 'error' });
            } else {
                setMessage({ text: 'Failed to submit application.', type: 'error' });
            }
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">

            {/* Header */}
            <div className="flex justify-between items-center pb-4">
                <h2 className="text-2xl font-bold">Find Your Dream Job</h2>
                <Button variant="destructive" onClick={logout}>
                    Logout
                </Button>
            </div>

            <Separator className="mb-6" />

            {/* Search Bar */}
            <div className="bg-muted/50 p-4 rounded-lg mb-6">
                <form onSubmit={handleSearch} className="flex gap-3">
                    <Input
                        type="text"
                        placeholder="Job title or keyword..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        className="flex-1"
                    />
                    <Input
                        type="text"
                        placeholder="Location..."
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="flex-1"
                    />
                    <Button type="submit">Search</Button>
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() => { setKeyword(''); setLocation(''); fetchJobs(); }}
                    >
                        Clear
                    </Button>
                </form>
            </div>

            {/* Success / Error Message */}
            {message.text && (
                <Alert
                    variant={message.type === 'success' ? 'default' : 'destructive'}
                    className="mb-6"
                >
                    <AlertDescription>{message.text}</AlertDescription>
                </Alert>
            )}

            {/* Job Listings */}
            <div className="flex flex-col gap-4">
                {jobs.length === 0 ? (
                    <p className="text-center text-muted-foreground text-lg py-12">
                        No jobs found matching your criteria.
                    </p>
                ) : (
                    jobs.map((job) => (
                        <Card key={job.id}>
                            <CardContent className="p-6 flex justify-between items-center gap-4">
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold mb-2">{job.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                                        {job.description}
                                    </p>
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline">📍 {job.location}</Badge>
                                        {job.salary && (
                                            <Badge variant="outline">💰 ${job.salary}</Badge>
                                        )}
                                        <Badge variant="outline">⏳ {job.deadline}</Badge>
                                    </div>
                                </div>

                                <div className="shrink-0">
                                    <Button onClick={() => handleApply(job.id)}>
                                        Apply Now
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>

        </div>
    );
};

export default JobSearch;