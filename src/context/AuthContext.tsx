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
        try {
            await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
        } catch (error: any) {
            const errorMessage = error.code === 'auth/invalid-credential'
                ? 'Invalid email or password'
                : error.code === 'auth/user-not-found'
                    ? 'No account found with this email'
                    : error.code === 'auth/wrong-password'
                        ? 'Incorrect password'
                        : 'Login failed. Please try again';
            throw new Error(errorMessage);
        }
    };

    const register = async (credentials: RegisterCredentials) => {
        try {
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
        } catch (error: any) {
            const errorMessage = error.code === 'auth/email-already-in-use'
                ? 'An account with this email already exists'
                : error.code === 'auth/weak-password'
                    ? 'Password should be at least 6 characters'
                    : error.code === 'auth/invalid-email'
                        ? 'Invalid email address'
                        : 'Registration failed. Please try again';
            throw new Error(errorMessage);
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
