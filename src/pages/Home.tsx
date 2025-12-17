import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Briefcase, TrendingUp, Building2, ArrowRight, Clock } from 'lucide-react';
import { useJobs } from '../context/JobContext';

const Home: React.FC = () => {
    const navigate = useNavigate();
    const { jobs } = useJobs();
    const [searchQuery, setSearchQuery] = useState('');
    const [locationQuery, setLocationQuery] = useState('');

    // Get latest 4 jobs
    const featuredJobs = jobs.slice(0, 4);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        navigate(`/jobs?q=${searchQuery}&loc=${locationQuery}`);
    };

    const categories = [
        { name: 'Technology', count: 450, icon: <Briefcase /> },
        { name: 'Marketing', count: 120, icon: <TrendingUp /> },
        { name: 'Finance', count: 230, icon: <Building2 /> },
        { name: 'Design', count: 180, icon: <Briefcase /> },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
                        Find Your Dream Job Today
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
                        Connecting thousands of job seekers with top employers. Your next career move starts here.
                    </p>

                    <div className="bg-white p-4 rounded-lg shadow-xl max-w-4xl mx-auto">
                        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
                                <input
                                    type="text"
                                    placeholder="Job title, keywords, or company"
                                    className="w-full pl-10 pr-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="flex-1 relative">
                                <MapPin className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
                                <input
                                    type="text"
                                    placeholder="Location (City, State, Zip)"
                                    className="w-full pl-10 pr-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                    value={locationQuery}
                                    onChange={(e) => setLocationQuery(e.target.value)}
                                />
                            </div>
                            <button
                                type="submit"
                                className="bg-blue-600 text-white font-bold py-3 px-8 rounded-md hover:bg-blue-700 transition duration-300"
                            >
                                Search Jobs
                            </button>
                        </form>
                    </div>

                    <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-blue-200">
                        <span>Popular Searches:</span>
                        <span className="bg-white/10 px-3 py-1 rounded-full cursor-pointer hover:bg-white/20">Frontend Developer</span>
                        <span className="bg-white/10 px-3 py-1 rounded-full cursor-pointer hover:bg-white/20">UX Designer</span>
                        <span className="bg-white/10 px-3 py-1 rounded-full cursor-pointer hover:bg-white/20">Marketing Manager</span>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-gray-100 py-10 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <p className="text-3xl font-bold text-blue-600">10k+</p>
                            <p className="text-gray-600">Active Jobs</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-blue-600">5k+</p>
                            <p className="text-gray-600">Companies</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-blue-600">1M+</p>
                            <p className="text-gray-600">Job Seekers</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Categories */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Popular Categories</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((category, index) => (
                            <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition cursor-pointer border border-gray-100 group">
                                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800">{category.name}</h3>
                                <p className="text-gray-500 mt-2">{category.count} Operations</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Jobs */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">Featured Jobs</h2>
                        <Link to="/jobs" className="flex items-center text-blue-600 font-semibold hover:text-blue-700">
                            View All Jobs <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {featuredJobs.map((job) => (
                            <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                                        <p className="text-gray-600 font-medium mt-1">{job.company}</p>
                                    </div>
                                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                                        {job.type}
                                    </span>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
                                    <span className="flex items-center"><MapPin className="h-4 w-4 mr-1" /> {job.location}</span>
                                    <span className="flex items-center"><Briefcase className="h-4 w-4 mr-1" /> {job.salary}</span>
                                    <span className="flex items-center"><Clock className="h-4 w-4 mr-1" /> {job.postedDate}</span>
                                </div>

                                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                                    <span className="text-sm text-gray-500 line-clamp-1 w-2/3">{job.description}</span>
                                    <Link to={`/jobs/${job.id}`} className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-blue-600 py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center text-white">
                    <h2 className="text-3xl font-bold mb-4">Ready to take the next step?</h2>
                    <p className="text-lg text-blue-100 mb-8">Join thousands of job seekers and find the perfect opportunity for your career growth.</p>
                    <div className="flex justify-center gap-4">
                        <Link to="/register" className="bg-white text-blue-600 px-8 py-3 rounded-md font-bold hover:bg-gray-100 transition">
                            Create Account
                        </Link>
                        <Link to="/jobs" className="border border-white text-white px-8 py-3 rounded-md font-bold hover:bg-blue-700 transition">
                            Browse Jobs
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
