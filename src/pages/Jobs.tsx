import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { Search, MapPin, Briefcase, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Jobs: React.FC = () => {
    const [searchParams] = useSearchParams();
    const { jobs } = useJobs();
    const [filteredJobs, setFilteredJobs] = useState(jobs);

    // Filter States
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [locationQuery, setLocationQuery] = useState(searchParams.get('loc') || '');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedType, setSelectedType] = useState('');

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const jobsPerPage = 5;

    // Apply filters
    useEffect(() => {
        let result = jobs;

        if (searchQuery) {
            result = result.filter(job =>
                job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                job.company.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (locationQuery) {
            result = result.filter(job =>
                job.location.toLowerCase().includes(locationQuery.toLowerCase())
            );
        }

        if (selectedCategory) {
            result = result.filter(job => job.category === selectedCategory);
        }

        if (selectedType) {
            result = result.filter(job => job.type === selectedType);
        }

        setFilteredJobs(result);
        setCurrentPage(1); // Reset to page 1 on filter change
    }, [jobs, searchQuery, locationQuery, selectedCategory, selectedType]);

    // Pagination Logic
    const indexOfLastJob = currentPage * jobsPerPage;
    const indexOfFirstJob = indexOfLastJob - jobsPerPage;
    const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

    const categories = Array.from(new Set(jobs.map(j => j.category)));
    const types = Array.from(new Set(jobs.map(j => j.type)));

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-8">

                    {/* Filters Sidebar */}
                    <div className="w-full md:w-1/4 space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex items-center mb-4">
                                <Filter className="h-5 w-5 text-blue-600 mr-2" />
                                <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Title or Company"
                                            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="City or State"
                                            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                                            value={locationQuery}
                                            onChange={(e) => setLocationQuery(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select
                                        className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                    >
                                        <option value="">All Categories</option>
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
                                    <select
                                        className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                                        value={selectedType}
                                        onChange={(e) => setSelectedType(e.target.value)}
                                    >
                                        <option value="">All Types</option>
                                        {types.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>

                                <button
                                    onClick={() => {
                                        setSearchQuery('');
                                        setLocationQuery('');
                                        setSelectedCategory('');
                                        setSelectedType('');
                                    }}
                                    className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Job List */}
                    <div className="w-full md:w-3/4">
                        <h1 className="text-2xl font-bold text-gray-900 mb-6">
                            {filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Found
                        </h1>

                        <div className="space-y-4">
                            {currentJobs.length > 0 ? (
                                currentJobs.map((job) => (
                                    <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                                        <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                                            <div className="flex-1">
                                                <Link to={`/jobs/${job.id}`}>
                                                    <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition">{job.title}</h3>
                                                </Link>
                                                <p className="text-gray-600 font-medium">{job.company}</p>

                                                <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                                                    <span className="flex items-center"><MapPin className="h-4 w-4 mr-1" /> {job.location}</span>
                                                    <span className="flex items-center"><Briefcase className="h-4 w-4 mr-1" /> {job.salary}</span>
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                        {job.type}
                                                    </span>
                                                </div>

                                                <p className="mt-3 text-sm text-gray-500 line-clamp-2">{job.description}</p>
                                            </div>

                                            <div className="flex flex-col sm:items-end gap-2 min-w-[120px]">
                                                <span className="text-sm text-gray-400">{job.postedDate}</span>
                                                <Link
                                                    to={`/jobs/${job.id}`}
                                                    className="w-full sm:w-auto text-center bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition"
                                                >
                                                    Apply Now
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
                                    <p className="text-gray-500 text-lg">No jobs found using these filters.</p>
                                </div>
                            )}
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="mt-8 flex justify-center items-center space-x-4">
                                <button
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                    className={`p-2 rounded-md border ${currentPage === 1 ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </button>
                                <span className="text-gray-600 font-medium">Page {currentPage} of {totalPages}</span>
                                <button
                                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                    disabled={currentPage === totalPages}
                                    className={`p-2 rounded-md border ${currentPage === totalPages ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                                >
                                    <ChevronRight className="h-5 w-5" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Jobs;
