import React, { createContext, useContext, useState, ReactNode } from 'react';

type User = {
    id: string;
    name: string;
    email: string;
};

interface AuthContextType {
    user: User | null;
    login: (email: string) => Promise<void>;
    register: (email: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Mock Login
    const login = async (email: string) => {
        setIsLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUser({ id: '1', name: 'John Doe', email });
        setIsLoading(false);
    };

    // Mock Register
    const register = async (email: string, name: string) => {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUser({ id: '1', name, email });
        setIsLoading(false);
    };

    const logout = async () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
