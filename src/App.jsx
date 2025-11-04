import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

// Import our components
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Import our pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import AdminQuizDetail from './pages/AdminQuizDetail.jsx';
import QuizAttempt from './pages/QuizAttempt';

function App() {
    const { isAuthenticated } = useAuth();

    return (
        <BrowserRouter>
            <Routes>
                {/* Routes wrapped in the main Layout (with navbar) */}
                <Route element={<Layout />}>
                    
                    {/* Home route with smart redirect */}
                    <Route path="/" element={<Home />} />
                    
                    {/* === ADMIN PROTECTED ROUTES === */}
                    <Route element={<ProtectedRoute role="admin" />}>
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/admin/quiz/:quizId" element={<AdminQuizDetail />} />
                        {/* We will add /admin/quiz/:quizId here later */}
                    </Route>

                    {/* === STUDENT PROTECTED ROUTES === */}
                    <Route element={<ProtectedRoute role="student" />}>
                        <Route path="/student/dashboard" element={<StudentDashboard />} />
                        <Route path="/attempt/:assignmentId" element={<QuizAttempt />} />
                        {/* We will add /attempt/:assignmentId here later */}
                    </Route>
                </Route>

                {/* Routes without the main Layout (e.g., Login/Register) */}
                <Route
                    path="/login"
                    element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
                />
                <Route
                    path="/register"
                    element={isAuthenticated ? <Navigate to="/" replace /> : <Register />}
                />

                {/* Catch-all for 404 Not Found */}
                <Route path="*" element={<div>404 Not Found</div>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;