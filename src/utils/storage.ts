export const STORAGE_KEYS = {
    USERS: 'job_portal_users',
    JOBS: 'job_portal_jobs',
    CURRENT_USER: 'job_portal_current_user',
    APPLICATIONS: 'job_portal_applications',
    SAVED_JOBS: 'job_portal_saved_jobs',
};

export const getStorageData = <T>(key: string, defaultValue: T): T => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error(`Error reading ${key} from localStorage:`, error);
        return defaultValue;
    }
};

export const setStorageData = <T>(key: string, data: T): void => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error(`Error writing ${key} to localStorage:`, error);
    }
};
