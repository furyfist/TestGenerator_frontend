import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Layout = () => {
    const { isAuthenticated, logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div>
            <nav style={{ padding: '1rem', background: '#eee', display: 'flex', justifyContent: 'space-between' }}>
                <Link to="/">Home</Link>
                {isAuthenticated ? (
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
                <Outlet /> {/* This is where our pages will be rendered */}
            </main>
        </div>
    );
};

export default Layout;