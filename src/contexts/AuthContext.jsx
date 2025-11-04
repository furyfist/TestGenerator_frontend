import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, getMe } from '../services/apiService';

// 1. Create the Context
const AuthContext = createContext(null);

// 2. Create the Provider Component
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [isLoading, setIsLoading] = useState(true);

    // 3. Check for existing login on app load
    useEffect(() => {
        const loadUserFromToken = async () => {
            if (token) {
                try {
                    // We already set the token in apiService's interceptor
                    const { data: userData } = await getMe();
                    setUser(userData);
                } catch (error) {
                    // Token was invalid
                    localStorage.removeItem('token');
                    setToken(null);
                }
            }
            setIsLoading(false);
        };
        loadUserFromToken();
    }, [token]); // This effect runs when the app loads or when token changes

    // 4. Login function
    const login = async (email, password) => {
        try {
            const { data: loginData } = await apiLogin(email, password);
            setToken(loginData.access_token);
            localStorage.setItem('token', loginData.access_token);

            // After logging in, fetch user data
            const { data: userData } = await getMe();
            setUser(userData);
            return userData; // Return user to the login page for redirection
        } catch (error) {
            console.error('Login failed', error);
            throw error; // Throw error to be caught by the login page
        }
    };

    // 5. Logout function
    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
    };

    // 6. Value to be passed to consuming components
    const value = {
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token,
        isLoading,
    };

    return (
        <AuthContext.Provider value={value}>
            {!isLoading && children}
        </AuthContext.Provider>
    );
};

// 7. Custom hook to easily use the context
export const useAuth = () => {
    return useContext(AuthContext);
};