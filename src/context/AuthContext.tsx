import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { MOCK_USERS, type User } from '../data/mockData';
import { STORAGE_KEYS, getStorageData, setStorageData } from '../utils/storage';

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<boolean>;
    register: (user: Omit<User, 'id'>) => Promise<boolean>;
    logout: () => void;
    updateProfile: (updatedUser: Partial<User>) => void;
    isAuthenticated: boolean;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Initialize data
    useEffect(() => {
        // Seed users if not exists
        const existingUsers = getStorageData<User[]>(STORAGE_KEYS.USERS, []);
        if (existingUsers.length === 0) {
            setStorageData(STORAGE_KEYS.USERS, MOCK_USERS);
        }

        // Check for active session
        const storedUser = getStorageData<User | null>(STORAGE_KEYS.CURRENT_USER, null);
        if (storedUser) {
            setUser(storedUser);
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const users = getStorageData<User[]>(STORAGE_KEYS.USERS, MOCK_USERS);
        const validUser = users.find(u => u.email === email && u.password === password);

        if (validUser) {
            setUser(validUser);
            setStorageData(STORAGE_KEYS.CURRENT_USER, validUser);
            return true;
        }
        return false;
    };

    const register = async (newUser: Omit<User, 'id'>): Promise<boolean> => {
        await new Promise(resolve => setTimeout(resolve, 800));

        const users = getStorageData<User[]>(STORAGE_KEYS.USERS, MOCK_USERS);

        if (users.some(u => u.email === newUser.email)) {
            return false; // Email exists
        }

        const createdUser: User = {
            ...newUser,
            id: Math.random().toString(36).substr(2, 9),
        };

        const updatedUsers = [...users, createdUser];
        setStorageData(STORAGE_KEYS.USERS, updatedUsers);

        // Auto login after register
        setUser(createdUser);
        setStorageData(STORAGE_KEYS.CURRENT_USER, createdUser);

        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    };

    const updateProfile = (updatedData: Partial<User>) => {
        if (!user) return;

        const updatedUser = { ...user, ...updatedData };
        setUser(updatedUser);
        setStorageData(STORAGE_KEYS.CURRENT_USER, updatedUser);

        // Update in main user list as well
        const users = getStorageData<User[]>(STORAGE_KEYS.USERS, []);
        const updatedUsersList = users.map(u => u.id === user.id ? updatedUser : u);
        setStorageData(STORAGE_KEYS.USERS, updatedUsersList);
    };

    return (
        <AuthContext.Provider value={{
            user,
            login,
            register,
            logout,
            updateProfile,
            isAuthenticated: !!user,
            isLoading
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
