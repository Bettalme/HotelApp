import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../config/firebase';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    User as FirebaseUser
} from 'firebase/auth';
import { AuthContextType, LoginCredentials, RegisterCredentials, User } from '../types/AuthTypes';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser) {
                setUser({
                    id: firebaseUser.uid,
                    email: firebaseUser.email || '',
                    name: firebaseUser.displayName || 'User',
                    avatar: firebaseUser.photoURL || undefined
                });
            } else {
                setUser(null);
            }
            setIsLoading(false);
        });

        return unsubscribe;
    }, []);

    const login = async (credentials: LoginCredentials) => {
        await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
    };

    const register = async (credentials: RegisterCredentials) => {
        const userCredential = await createUserWithEmailAndPassword(auth, credentials.email, credentials.password);
        if (userCredential.user) {
            await updateProfile(userCredential.user, {
                displayName: credentials.name
            });
            // Update local state immediately to reflect name
            setUser({
                id: userCredential.user.uid,
                email: userCredential.user.email || '',
                name: credentials.name,
            });
        }
    };

    const logout = async () => {
        await signOut(auth);
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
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
