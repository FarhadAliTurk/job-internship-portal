import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import { MapPin, Briefcase, DollarSign, Calendar, Building, CheckCircle, Bookmark, ArrowLeft } from 'lucide-react';
import { type Job } from '../data/mockData';

const JobDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getJobById, saveJob, applyJob, isJobSaved, hasApplied, jobs } = useJobs();
    const { isAuthenticated } = useAuth();

    const [job, setJob] = useState<Job | undefined>(undefined);
    const [relatedJobs, setRelatedJobs] = useState<Job[]>([]);
    const [isToastVisible, setIsToastVisible] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    useEffect(() => {
        if (id) {
            const foundJob = getJobById(id);
            if (foundJob) {
                setJob(foundJob);
                // Find related jobs in same category, excluding current
                const related = jobs
                    .filter(j => j.category === foundJob.category && j.id !== foundJob.id)
                    .slice(0, 3);
                setRelatedJobs(related);
            } else {
                // Job not found handling could go here
            }
        }
    }, [id, jobs, getJobById]);

    if (!job) {
        return <div className="text-center py-20">Loading job details...</div>;
    }

    const showToast = (message: string) => {
        setToastMessage(message);
        setIsToastVisible(true);
        setTimeout(() => setIsToastVisible(false), 3000);
    };

    const handleApply = () => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: location } });
            return;
        }
        applyJob(job.id);
        showToast('Application submitted successfully!');
    };

    const handleSave = () => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: location } });
            return;
        }
        saveJob(job.id);
        const saved = isJobSaved(job.id);
        showToast(saved ? 'Job removed from saved items.' : 'Job saved successfully!');
    };

    const isSaved = isJobSaved(job.id);
    const isApplied = hasApplied(job.id);

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
            {/* Toast Notification */}
            {isToastVisible && (
                <div className="fixed top-24 right-5 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in-down">
                    {toastMessage}
                </div>
            )}

            <div className="max-w-5xl mx-auto">
                <Link to="/jobs" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-6 transition">
                    <ArrowLeft className="h-4 w-4 mr-1" /> Back to Jobs
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
                                    <div className="flex items-center mt-2 text-gray-600">
                                        <Building className="h-5 w-5 mr-2 text-blue-500" />
                                        <span className="font-medium text-lg">{job.company}</span>
                                    </div>
                                </div>
                                {isAuthenticated && (
                                    <button
                                        onClick={handleSave}
                                        className={`p-2 rounded-full border ${isSaved ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-gray-200 text-gray-400 hover:text-blue-600'} transition`}
                                    >
                                        <Bookmark className={`h-6 w-6 ${isSaved ? 'fill-current' : ''}`} />
                                    </button>
                                )}
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-100">
                                <div>
                                    <div className="text-sm text-gray-500 mb-1 flex items-center"><MapPin className="h-4 w-4 mr-1" /> Location</div>
                                    <div className="font-semibold text-gray-900">{job.location}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 mb-1 flex items-center"><Briefcase className="h-4 w-4 mr-1" /> Type</div>
                                    <div className="font-semibold text-gray-900">{job.type}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 mb-1 flex items-center"><DollarSign className="h-4 w-4 mr-1" /> Salary</div>
                                    <div className="font-semibold text-gray-900">{job.salary}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 mb-1 flex items-center"><Calendar className="h-4 w-4 mr-1" /> Posted</div>
                                    <div className="font-semibold text-gray-900">{job.postedDate}</div>
                                </div>
                            </div>

                            <div className="mt-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Job Description</h3>
                                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                                    {job.description}
                                </p>
                            </div>

                            <div className="mt-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Requirements</h3>
                                <ul className="space-y-3">
                                    {job.requirements.map((req, index) => (
                                        <li key={index} className="flex items-start text-gray-600">
                                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                                            <span>{req}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Job Overview</h3>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Job ID:</span>
                                    <span className="font-medium text-gray-900">{job.id}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Category:</span>
                                    <span className="font-medium text-gray-900">{job.category}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleApply}
                                disabled={isApplied}
                                className={`w-full py-3 px-4 rounded-lg font-bold text-white transition shadow-lg ${isApplied
                                    ? 'bg-green-600 cursor-default hover:bg-green-600'
                                    : 'bg-blue-600 hover:bg-blue-700 hover:shadow-xl'
                                    }`}
                            >
                                {isApplied ? 'Applied Already' : 'Apply Now'}
                            </button>

                            {!isAuthenticated && (
                                <p className="text-xs text-center text-gray-500 mt-2">
                                    Please <Link to="/login" className="text-blue-600 hover:underline">login</Link> to apply
                                </p>
                            )}
                        </div>

                        {/* Related Jobs */}
                        {relatedJobs.length > 0 && (
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Related Jobs</h3>
                                <div className="space-y-4">
                                    {relatedJobs.map(rJob => (
                                        <div key={rJob.id} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                                            <Link to={`/jobs/${rJob.id}`} className="block group">
                                                <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition">{rJob.title}</h4>
                                                <p className="text-sm text-gray-500">{rJob.company}</p>
                                                <div className="flex justify-between items-center mt-2 text-xs text-gray-400">
                                                    <span>{rJob.location}</span>
                                                    <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-500">{rJob.type}</span>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetail;
