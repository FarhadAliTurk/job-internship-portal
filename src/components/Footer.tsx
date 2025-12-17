import React from 'react';
import { Briefcase, Twitter, Linkedin, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center">
                            <Briefcase className="h-8 w-8 text-blue-500" />
                            <span className="ml-2 text-xl font-bold">JobPortal</span>
                        </div>
                        <p className="mt-4 text-gray-400 text-sm">
                            Connecting talent with opportunity. Find your dream job or internship today.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">For Candidates</h3>
                        <ul className="mt-4 space-y-4">
                            <li><a href="#" className="text-base text-gray-400 hover:text-white">Browse Jobs</a></li>
                            <li><a href="#" className="text-base text-gray-400 hover:text-white">Browse Companies</a></li>
                            <li><a href="#" className="text-base text-gray-400 hover:text-white">Career Advice</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">For Employers</h3>
                        <ul className="mt-4 space-y-4">
                            <li><a href="#" className="text-base text-gray-400 hover:text-white">Post a Job</a></li>
                            <li><a href="#" className="text-base text-gray-400 hover:text-white">Pricing</a></li>
                            <li><a href="#" className="text-base text-gray-400 hover:text-white">Hiring Solutions</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">Follow Us</h3>
                        <div className="flex space-x-6 mt-4">
                            <a href="#" className="text-gray-400 hover:text-white">
                                <Twitter className="h-6 w-6" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white">
                                <Linkedin className="h-6 w-6" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white">
                                <Facebook className="h-6 w-6" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-700 pt-8 text-center">
                    <p className="text-base text-gray-400">&copy; 2025 JobPortal Inc. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
