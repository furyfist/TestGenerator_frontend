import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getQuizForAttempt, submitQuiz } from '../services/apiService';

const QuizAttempt = () => {
    const { assignmentId } = useParams(); // Get assignment ID from URL
    const navigate = useNavigate();
    
    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // This state will hold the student's answers, e.g., { 1: "A", 2: "C" }
    const [answers, setAnswers] = useState({});
    
    // New state for the submit button
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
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

    // The full submit handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // 1. Check if all questions have been answered
        if (Object.keys(answers).length !== quiz.questions.length) {
            setError("Please answer all questions before submitting.");
            return;
        }

        setIsSubmitting(true);
        setError('');

        // 2. Format the answers from our state { 1: "A" }
        //    into the array our API expects [ { question_id: 1, selected_answer: "A" } ]
        const formattedAnswers = Object.keys(answers).map((questionId) => ({
            question_id: parseInt(questionId, 10),
            selected_answer: answers[questionId],
        }));

        try {
            // 3. Call the API
            const { data: results } = await submitQuiz(assignmentId, formattedAnswers);
            
            // 4. Show the score and redirect
            // NOTE: We use alert() here for simplicity. In a real app, you'd use a modal.
            alert(`Quiz Submitted! You scored: ${results.score} / ${results.total_marks}`);
            navigate('/student/dashboard');

        } catch (err) {
            setError('Failed to submit quiz. Please try again.');
            console.error(err);
            setIsSubmitting(false);
        }
    };

    if (loading) return <div>Loading Quiz...</div>;
    if (error) return <div style={{ color: 'red' }}>{error}</div>;
    if (!quiz) return <div>Quiz not found.</div>;

    return (
        <div>
            <h2>{quiz.title}</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            <form onSubmit={handleSubmit}>
                {quiz.questions.map((question, index) => (
                    <div key={question.id} style={{ margin: '1.5rem 0', border: '1px solid #eee', padding: '1rem' }}>
                        <h4>{index + 1}. {question.text} ({question.marks} marks)</h4>
                        
                        {Object.keys(question.options_json).map((optionKey) => (
                            <div key={optionKey}>
                                <label>
                                    <input
                                        type="radio"
                                        name={`question_${question.id}`}
                                        value={optionKey}
                                        checked={answers[question.id] === optionKey}
                                        onChange={() => handleAnswerChange(question.id, optionKey)}
                                    />
                                    {optionKey}: {question.options_json[optionKey]}
                                </label>
                            </div>
                        ))}
                    </div>
                ))}
                
                <button 
                    type="submit" 
                    style={{ fontSize: '1.2rem', padding: '0.5rem 1rem' }}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
                </button>
            </form>
        </div>
    );
};

export default QuizAttempt;