import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

const Home = () => {
    // 1. Get isLoading AND user
    const { user, isAuthenticated, isLoading } = useAuth();

    // 2. Wait for the context to be ready
    if (isLoading) {
        return <div>Loading...</div>;
    }

    // 3. If not logged in, go to login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // 4. Only *after* we are done loading AND are authenticated,
    //    can we safely check the user object.
    if (user) {
        if (user.role === 'admin' || user.role === 'teacher') {
            return <Navigate to="/admin/dashboard" replace />;
        } else {
            return <Navigate to="/student/dashboard" replace />;
        }
    }

    // Failsafe in case something went wrong (e.g., bad token)
    return <Navigate to="/login" replace />;
};

export default Home;