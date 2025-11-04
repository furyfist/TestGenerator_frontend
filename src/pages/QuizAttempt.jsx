import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getQuizForAttempt } from '../services/apiService'; // Import our API function

const QuizAttempt = () => {
    const { assignmentId } = useParams(); // Get assignment ID from URL
    const navigate = useNavigate();
    
    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // This state will hold the student's answers, e.g., { 1: "A", 2: "C" }
    // (where 1 and 2 are question_ids)
    const [answers, setAnswers] = useState({});

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                // Call the API to get the quiz title and its questions
                const { data } = await getQuizForAttempt(assignmentId);
                setQuiz(data);
            } catch (err) {
                setError('Failed to load quiz. Please go back and try again.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuiz();
    }, [assignmentId]);

    // A handler to update our 'answers' state when a student clicks an option
    const handleAnswerChange = (questionId, selectedOption) => {
        setAnswers((prevAnswers) => ({
            ...prevAnswers,
            [questionId]: selectedOption,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // We will build this in the *next* step
        alert("Submit logic coming soon!");
        console.log("Final Answers:", answers);
    };

    if (loading) return <div>Loading Quiz...</div>;
    if (error) return <div style={{ color: 'red' }}>{error}</div>;
    if (!quiz) return <div>Quiz not found.</div>;

    return (
        <div>
            <h2>{quiz.title}</h2>
            <form onSubmit={handleSubmit}>
                {quiz.questions.map((question, index) => (
                    <div key={question.id} style={{ margin: '1.5rem 0', border: '1px solid #eee', padding: '1rem' }}>
                        <h4>{index + 1}. {question.text} ({question.marks} marks)</h4>
                        
                        {/* We use Object.keys to map over the options_json (A, B, C, D) */}
                        {Object.keys(question.options_json).map((optionKey) => (
                            <div key={optionKey}>
                                <label>
                                    <input
                                        type="radio"
                                        name={`question_${question.id}`}
                                        value={optionKey}
                                        // Check if this option is the one selected in our state
                                        checked={answers[question.id] === optionKey}
                                        onChange={() => handleAnswerChange(question.id, optionKey)}
                                    />
                                    {optionKey}: {question.options_json[optionKey]}
                                </label>
                            </div>
                        ))}
                    </div>
                ))}
                
                <button type="submit" style={{ fontSize: '1.2rem', padding: '0.5rem 1rem' }}>
                    Submit Quiz
                </button>
            </form>
        </div>
    );
};

export default QuizAttempt;