'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// Types
export type UserRole = 'Staff' | 'Manager' | 'Admin';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    storeId: number;
    positionName: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check localStorage for existing session
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        // Mock login logic - replace with actual API call later
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API delay

        // Mock user data based on email (for testing)
        const mockUser: User = {
            id: '1',
            name: 'Test User',
            email,
            role: email.includes('admin') ? 'Admin' : email.includes('manager') ? 'Manager' : 'Staff',
            storeId: 1,
            positionName: 'Barista',
        };

        setUser(mockUser);
        localStorage.setItem('user', JSON.stringify(mockUser));
        setIsLoading(false);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
