import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Layout = () => {
    // 1. Get isLoading from our context
    const { isAuthenticated, logout, user, isLoading } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // 2. Add this loading check.
    // If the app is still fetching the user, show a loading screen
    // instead of trying to render the broken navbar.
    if (isLoading) {
        return <div>Loading application...</div>;
    }

    // 3. By the time we get here, isLoading is false and
    // 'user' is either an object or still null (if not logged in).
    return (
        <div>
            <nav style={{ padding: '1rem', background: '#eee', display: 'flex', justifyContent: 'space-between' }}>
                <Link to="/">Home</Link>
                
                {/* 4. Make this check safer: only show if user is fully loaded */}
                {isAuthenticated && user ? (
                    <div>
                        <span style={{ marginRight: '1rem' }}>Welcome, {user.name} ({user.role})</span>
                        <button onClick={handleLogout}>Logout</button>
                    </div>
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </nav>
            <hr />
            <main style={{ padding: '1rem' }}>
                <Outlet /> {/* This renders AdminDashboard, etc. */}
            </main>
        </div>
    );
};

export default Layout;