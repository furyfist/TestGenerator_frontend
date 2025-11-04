import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createQuiz } from '../services/apiService'; // Import our API function

const AdminDashboard = () => {
    const [title, setTitle] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // 1. Call the API to create the quiz
            const { data: newQuiz } = await createQuiz(title);
            
            // 2. On success, navigate to the new quiz's detail page
            //    We will build this page in the *next* step
            navigate(`/admin/quiz/${newQuiz.id}`);

        } catch (err) {
            setError('Failed to create quiz. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Admin Dashboard</h2>
            <hr />
            
            <div style={{ marginTop: '2rem' }}>
                <h3>Create a New Quiz</h3>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>Quiz Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g., Physics Quiz 1"
                            required
                            style={{ width: '300px', marginLeft: '0.5rem' }}
                        />
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Creating...' : 'Create Quiz and Add Questions'}
                    </button>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                </form>
            </div>
            
            {/* We can add a list of existing quizzes here later */}
        </div>
    );
};

export default AdminDashboard;