import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { MOCK_JOBS, type Job } from '../data/mockData';
import { STORAGE_KEYS, getStorageData, setStorageData } from '../utils/storage';
import { useAuth } from './AuthContext';

interface JobContextType {
    jobs: Job[];
    loading: boolean;
    savedJobs: string[];
    appliedJobs: string[];
    searchJobs: (query: string, filters?: any) => Job[];
    getJobById: (id: string) => Job | undefined;
    saveJob: (jobId: string) => void;
    applyJob: (jobId: string) => void;
    isJobSaved: (jobId: string) => boolean;
    hasApplied: (jobId: string) => boolean;
    addJob: (job: Omit<Job, 'id' | 'postedDate'>) => void; // Admin only
    deleteJob: (id: string) => void; // Admin only
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export const JobProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [savedJobs, setSavedJobs] = useState<string[]>([]);
    const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    // Load initial data
    useEffect(() => {
        // Seed jobs if not exists
        const storedJobs = getStorageData<Job[]>(STORAGE_KEYS.JOBS, []);
        if (storedJobs.length === 0) {
            setStorageData(STORAGE_KEYS.JOBS, MOCK_JOBS);
            setJobs(MOCK_JOBS);
        } else {
            setJobs(storedJobs);
        }
        setLoading(false);
    }, []);

    // Load user specific data when user changes
    useEffect(() => {
        if (user) {
            const allSaved = getStorageData<Record<string, string[]>>(STORAGE_KEYS.SAVED_JOBS, {});
            const allApplied = getStorageData<Record<string, string[]>>(STORAGE_KEYS.APPLICATIONS, {});

            setSavedJobs(allSaved[user.id] || []);
            setAppliedJobs(allApplied[user.id] || []);
        } else {
            setSavedJobs([]);
            setAppliedJobs([]);
        }
    }, [user]);

    const searchJobs = (query: string, filters: any = {}): Job[] => {
        return jobs.filter(job => {
            const matchesQuery = query === '' ||
                job.title.toLowerCase().includes(query.toLowerCase()) ||
                job.company.toLowerCase().includes(query.toLowerCase());

            const matchesType = !filters.type || job.type === filters.type;
            const matchesCategory = !filters.category || job.category === filters.category;

            return matchesQuery && matchesType && matchesCategory;
        });
    };

    const getJobById = (id: string) => jobs.find(j => j.id === id);

    const saveJob = (jobId: string) => {
        if (!user) return;

        const allSaved = getStorageData<Record<string, string[]>>(STORAGE_KEYS.SAVED_JOBS, {});
        const userSaved = allSaved[user.id] || [];

        let newSaved;
        if (userSaved.includes(jobId)) {
            newSaved = userSaved.filter(id => id !== jobId);
        } else {
            newSaved = [...userSaved, jobId];
        }

        allSaved[user.id] = newSaved;
        setStorageData(STORAGE_KEYS.SAVED_JOBS, allSaved);
        setSavedJobs(newSaved);
    };

    const applyJob = (jobId: string) => {
        if (!user) return;

        const allApplied = getStorageData<Record<string, string[]>>(STORAGE_KEYS.APPLICATIONS, {});
        const userApplied = allApplied[user.id] || [];

        if (!userApplied.includes(jobId)) {
            const newApplied = [...userApplied, jobId];
            allApplied[user.id] = newApplied;
            setStorageData(STORAGE_KEYS.APPLICATIONS, allApplied);
            setAppliedJobs(newApplied);
        }
    };

    const isJobSaved = (jobId: string) => savedJobs.includes(jobId);
    const hasApplied = (jobId: string) => appliedJobs.includes(jobId);

    const addJob = (jobData: Omit<Job, 'id' | 'postedDate'>) => {
        const newJob: Job = {
            ...jobData,
            id: Math.random().toString(36).substr(2, 9),
            postedDate: new Date().toISOString().split('T')[0]
        };

        const updatedJobs = [newJob, ...jobs];
        setJobs(updatedJobs);
        setStorageData(STORAGE_KEYS.JOBS, updatedJobs);
    };

    const deleteJob = (id: string) => {
        const updatedJobs = jobs.filter(j => j.id !== id);
        setJobs(updatedJobs);
        setStorageData(STORAGE_KEYS.JOBS, updatedJobs);
    };

    return (
        <JobContext.Provider value={{
            jobs,
            savedJobs,
            appliedJobs,
            loading,
            searchJobs,
            getJobById,
            saveJob,
            applyJob,
            isJobSaved,
            hasApplied,
            addJob,
            deleteJob
        }}>
            {children}
        </JobContext.Provider>
    );
};

export const useJobs = () => {
    const context = useContext(JobContext);
    if (context === undefined) {
        throw new Error('useJobs must be used within a JobProvider');
    }
    return context;
};
