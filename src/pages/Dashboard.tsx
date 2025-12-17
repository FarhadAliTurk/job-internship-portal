import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Eye } from 'lucide-react';
import { type Job } from '../data/mockData';

const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const { jobs, deleteJob, addJob, appliedJobs, savedJobs, getJobById } = useJobs();

    // Admin State
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newJob, setNewJob] = useState<Partial<Job>>({
        title: '', company: '', location: '', type: 'Full-time', salary: '', category: 'IT', description: '', requirements: []
    });

    if (!user) return null;

    // --- Admin Logic ---
    const handleAddJob = (e: React.FormEvent) => {
        e.preventDefault();
        if (newJob.title && newJob.company) {
            addJob(newJob as any); // Cast for mock simplicity
            setIsAddModalOpen(false);
            setNewJob({ title: '', company: '', location: '', type: 'Full-time', salary: '', category: 'IT', description: '', requirements: [] });
        }
    };

    const handleDeleteJob = (id: string) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            deleteJob(id);
        }
    };

    // --- Candidate Logic ---
    const myAppliedJobs = appliedJobs.map(id => getJobById(id)).filter(Boolean) as Job[];
    const mySavedJobs = savedJobs.map(id => getJobById(id)).filter(Boolean) as Job[];

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                        <p className="text-gray-600">Welcome back, {user.name}</p>
                    </div>
                    <div className="flex gap-4">
                        <Link to="/profile" className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 font-medium">
                            Edit Profile
                        </Link>
                        {user.role === 'admin' && (
                            <button
                                onClick={() => setIsAddModalOpen(true)}
                                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium flex items-center"
                            >
                                <Plus className="h-4 w-4 mr-2" /> Post New Job
                            </button>
                        )}
                    </div>
                </div>

                {/* --- ADMIN VIEW --- */}
                {user.role === 'admin' ? (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                            <h2 className="text-lg font-semibold text-gray-800">Manage Jobs</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posted</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applications</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {jobs.map((job) => (
                                        <tr key={job.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <Link to={`/jobs/${job.id}`} className="text-blue-600 hover:text-blue-900 font-medium">{job.title}</Link>
                                                <div className="text-sm text-gray-500">{job.type}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{job.company}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{job.postedDate}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {/* Mock application count purely for UI demo */}
                                                {Math.floor(Math.random() * 20)} Applicants
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button onClick={() => handleDeleteJob(job.id)} className="text-red-600 hover:text-red-900 ml-4">
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    /* --- CANDIDATE VIEW --- */
                    <div className="space-y-8">
                        {/* Applied Jobs */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 bg-blue-50">
                                <h2 className="text-lg font-semibold text-blue-900">Applied Jobs</h2>
                            </div>
                            {myAppliedJobs.length > 0 ? (
                                <div className="divide-y divide-gray-100">
                                    {myAppliedJobs.map(job => (
                                        <div key={job.id} className="p-6 flex justify-between items-center hover:bg-gray-50">
                                            <div>
                                                <h3 className="font-bold text-gray-900">{job.title}</h3>
                                                <p className="text-gray-600">{job.company}</p>
                                                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full mt-2 inline-block">Applied</span>
                                            </div>
                                            <Link to={`/jobs/${job.id}`} className="text-blue-600 hover:text-blue-800">
                                                <Eye className="h-5 w-5" />
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center text-gray-500">
                                    <p>You haven't applied to any jobs yet.</p>
                                    <Link to="/jobs" className="text-blue-600 hover:underline mt-2 inline-block">Find jobs</Link>
                                </div>
                            )}
                        </div>

                        {/* Saved Jobs */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                                <h2 className="text-lg font-semibold text-gray-800">Saved Jobs</h2>
                            </div>
                            {mySavedJobs.length > 0 ? (
                                <div className="divide-y divide-gray-100">
                                    {mySavedJobs.map(job => (
                                        <div key={job.id} className="p-6 flex justify-between items-center hover:bg-gray-50">
                                            <div>
                                                <h3 className="font-bold text-gray-900">{job.title}</h3>
                                                <p className="text-gray-600">{job.company}</p>
                                            </div>
                                            <div className="flex gap-4">
                                                <Link to={`/jobs/${job.id}`} className="text-blue-600 hover:text-blue-800 font-medium text-sm">Apply</Link>
                                                <Link to={`/jobs/${job.id}`} className="text-gray-400 hover:text-gray-600">
                                                    <Eye className="h-5 w-5" />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center text-gray-500">
                                    <p>No saved jobs.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Add Job Modal (Admin Only) */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                        <h2 className="text-xl font-bold mb-4">Post a New Job</h2>
                        <form onSubmit={handleAddJob} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Job Title"
                                required
                                className="w-full border rounded p-2"
                                value={newJob.title}
                                onChange={e => setNewJob({ ...newJob, title: e.target.value })}
                            />
                            <input
                                type="text"
                                placeholder="Company Name"
                                required
                                className="w-full border rounded p-2"
                                value={newJob.company}
                                onChange={e => setNewJob({ ...newJob, company: e.target.value })}
                            />
                            <input
                                type="text"
                                placeholder="Location"
                                required
                                className="w-full border rounded p-2"
                                value={newJob.location}
                                onChange={e => setNewJob({ ...newJob, location: e.target.value })}
                            />
                            <div className="flex gap-2">
                                <select
                                    className="w-1/2 border rounded p-2"
                                    value={newJob.type}
                                    onChange={e => setNewJob({ ...newJob, type: e.target.value as any })}
                                >
                                    <option value="Full-time">Full-time</option>
                                    <option value="Part-time">Part-time</option>
                                    <option value="Contract">Contract</option>
                                    <option value="Internship">Internship</option>
                                </select>
                                <select
                                    className="w-1/2 border rounded p-2"
                                    value={newJob.category}
                                    onChange={e => setNewJob({ ...newJob, category: e.target.value })}
                                >
                                    <option value="IT">IT</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Design">Design</option>
                                    <option value="Finance">Finance</option>
                                </select>
                            </div>
                            <input
                                type="text"
                                placeholder="Salary Range (e.g. $50k - $80k)"
                                className="w-full border rounded p-2"
                                value={newJob.salary}
                                onChange={e => setNewJob({ ...newJob, salary: e.target.value })}
                            />
                            <textarea
                                placeholder="Job Description"
                                required
                                className="w-full border rounded p-2 h-24"
                                value={newJob.description}
                                onChange={e => setNewJob({ ...newJob, description: e.target.value })}
                            />
                            <div className="flex justify-end space-x-2 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                >
                                    Post Job
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
