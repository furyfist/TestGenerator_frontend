import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

const Home = () => {
    const { user, isAuthenticated } = useAuth();
    // Smart redirect:
    // If logged in, go to your dashboard.
    // If not logged in, go to login.
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    if (user.role === 'admin' || user.role === 'teacher') {
        return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/student/dashboard" replace />;
};
export default Home;