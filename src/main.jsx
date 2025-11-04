// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// 1. Import our new provider
import { AuthProvider } from './contexts/AuthContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        {/* 2. Wrap the <App /> with the <AuthProvider> */}
        <AuthProvider>
            <App />
        </AuthProvider>
    </React.StrictMode>
);