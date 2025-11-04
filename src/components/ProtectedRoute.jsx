import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ role }) => {
    const { user, isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return <div>Loading...</div>; // Or a proper spinner
    }

    if (!isAuthenticated) {
        // User is not logged in, redirect to login
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {
        // User is logged in, but doesn't have the required role
        // Redirect them to their own dashboard
        const redirectPath = user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard';
        return <Navigate to={redirectPath} replace />;
    }

    // User is authenticated and has the correct role, render the content
    return <Outlet />;
};

export default ProtectedRoute;