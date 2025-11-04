import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyAssignedQuizzes } from '../services/apiService'; // Import our API function
import { useAuth } from '../contexts/AuthContext'; // To check who is logged in

const StudentDashboard = () => {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth(); // Get the current user

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                // Call the API endpoint we built
                const { data } = await getMyAssignedQuizzes();
                setAssignments(data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch assignments. Please try again later.');
                setLoading(false);
            }
        };

        fetchAssignments();
    }, []); // The empty array [] means this runs once when the page loads

    if (loading) {
        return <div>Loading your assignments...</div>;
    }

    if (error) {
        return <div style={{ color: 'red' }}>{error}</div>;
    }

    return (
        <div>
            <h2>My Assigned Quizzes</h2>
            {assignments.length === 0 ? (
                <p>You have no pending quizzes. Great job!</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {assignments.map((assignment) => (
                        <div key={assignment.id} style={{ border: '1px solid #ccc', padding: '1rem' }}>
                            <h3>{assignment.quiz.title}</h3>
                            <p>Status: {assignment.status}</p>
                            <p>Assigned On: {new Date(assignment.assigned_at).toLocaleDateString()}</p>
                            
                            {/* We will make this link work in the next step */}
                            <Link to={`/attempt/${assignment.id}`}>
                                <button disabled={assignment.status === 'completed'}>
                                    {assignment.status === 'completed' ? 'View Results' : 'Start Quiz'}
                                </button>
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;