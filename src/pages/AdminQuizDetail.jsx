// src/pages/AdminQuizDetail.jsx

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
    addQuestionToQuiz, 
    assignQuizToStudent, 
    getQuizResults 
} from '../services/apiService';

const AdminQuizDetail = () => {
    // Get the 'quizId' from the URL (e.g., "2")
    const { quizId } = useParams();

    // --- State for Add Question ---
    const [text, setText] = useState('');
    const [marks, setMarks] = useState(1);
    const [correctAnswer, setCorrectAnswer] = useState('A');
    const [optionA, setOptionA] = useState('');
    const [optionB, setOptionB] = useState('');
    const [optionC, setOptionC] = useState('');
    const [optionD, setOptionD] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    // --- State for Assign Quiz ---
    const [studentId, setStudentId] = useState('');
    const [assignError, setAssignError] = useState('');
    const [assignSuccess, setAssignSuccess] = useState('');
    const [assignLoading, setAssignLoading] = useState(false);

    // --- State for Results Table ---
    const [results, setResults] = useState([]);
    const [resultsLoading, setResultsLoading] = useState(true);
    const [resultsError, setResultsError] = useState('');

    // --- Helper function to refresh results table ---
    const refreshResults = async () => {
        try {
            const { data } = await getQuizResults(quizId);
            setResults(data);
        } catch (err) {
            setResultsError('Failed to refresh results.');
        }
    };

    // --- Fetch Results on Page Load ---
    useEffect(() => {
        const fetchResults = async () => {
            try {
                setResultsLoading(true);
                const { data } = await getQuizResults(quizId);
                setResults(data);
            } catch (err) {
                setResultsError('Failed to load results.');
            } finally {
                setResultsLoading(false);
            }
        };
        fetchResults();
    }, [quizId]); // Run this effect when the component loads

    // --- Handler for Adding Questions ---
    const handleAddQuestion = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        const options_json = { A: optionA, B: optionB, C: optionC, D: optionD };
        const questionData = {
            text,
            options_json,
            correct_answer: correctAnswer,
            marks: parseInt(marks, 10),
        };

        try {
            await addQuestionToQuiz(quizId, questionData);
            setSuccess('Question added successfully!');
            // Reset the form
            setText(''); setOptionA(''); setOptionB(''); setOptionC(''); setOptionD('');
            setMarks(1); setCorrectAnswer('A');
        } catch (err) {
            setError('Failed to add question. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // --- Handler for Assigning Quiz ---
    const handleAssignQuiz = async (e) => {
        e.preventDefault();
        setAssignError('');
        setAssignSuccess('');
        setAssignLoading(true);

        try {
            await assignQuizToStudent(quizId, parseInt(studentId, 10));
            setAssignSuccess(`Quiz successfully assigned to student ID: ${studentId}`);
            setStudentId(''); // Clear the input
            refreshResults(); // Re-fetch the results table
        } catch (err) {
            if (err.response && err.response.data.detail) {
                setAssignError(err.response.data.detail);
            } else {
                setAssignError('Failed to assign quiz.');
            }
            console.error(err);
        } finally {
            setAssignLoading(false);
        }
    };

    // --- Styles (for readability) ---
    const formStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        border: '1px solid #ccc',
        padding: '1rem',
        maxWidth: '600px',
    };
    const inputStyle = { width: '100%' };
    const tableStyle = { width: '100%', borderCollapse: 'collapse' };
    const thStyle = { border: '1px solid #ccc', padding: '8px', background: '#eee' };
    const tdStyle = { border: '1px solid #ccc', padding: '8px' };

    // --- JSX Return ---
    return (
        <div>
            <h2>Manage Quiz (ID: {quizId})</h2>
            <hr />

            {/* --- RESULTS TABLE --- */}
            <section style={{ marginTop: '2rem' }}>
                <h3>Quiz Results</h3>
                {resultsLoading && <p>Loading results...</p>}
                {resultsError && <p style={{ color: 'red' }}>{resultsError}</p>}
                {!resultsLoading && !resultsError && (
                    <table style={tableStyle}>
                        <thead>
                            <tr style={{ background: '#eee' }}>
                                <th style={thStyle}>Student ID</th>
                                <th style={thStyle}>Name</th>
                                <th style={thStyle}>Email</th>
                                <th style={thStyle}>Status</th>
                                <th style={thStyle}>Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ ...tdStyle, textAlign: 'center' }}>
                                        No students have been assigned this quiz yet.
                                    </td>
                                </tr>
                            ) : (
                                results.map((result) => (
                                    <tr key={result.id}>
                                        <td style={tdStyle}>{result.student.id}</td>
                                        <td style={tdStyle}>{result.student.name}</td>
                                        <td style={tdStyle}>{result.student.email}</td>
                                        <td style={tdStyle}>{result.status}</td>
                                        <td style={tdStyle}>
                                            {result.score !== null ? `${result.score}` : 'N/A'}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}
            </section>

            {/* --- ASSIGN QUIZ FORM --- */}
            <section style={{ marginTop: '2rem' }}>
                <h3>Assign Quiz to Student</h3>
                <form onSubmit={handleAssignQuiz} style={formStyle}>
                    <label>Student ID:</label>
                    <input
                        type="number"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        placeholder="Enter the student's user ID"
                        required
                        style={inputStyle}
                    />
                    <button type="submit" style={{ marginTop: '1rem' }} disabled={assignLoading}>
                        {assignLoading ? 'Assigning...' : 'Assign Quiz'}
                    </button>
                    {assignSuccess && <p style={{ color: 'green' }}>{assignSuccess}</p>}
                    {assignError && <p style={{ color: 'red' }}>{assignError}</p>}
                </form>
            </section>

            {/* --- ADD QUESTION FORM --- */}
            <section style={{ marginTop: '2rem' }}>
                <h3>Add a New Question</h3>
                <form onSubmit={handleAddQuestion} style={formStyle}>
                    <label>Question Text:</label>
                    <input type="text" value={text} onChange={(e) => setText(e.target.value)} required style={inputStyle} />
                    
                    <label>Option A:</label>
                    <input type="text" value={optionA} onChange={(e) => setOptionA(e.target.value)} required style={inputStyle} />
                    
                    <label>Option B:</label>
                    <input type="text" value={optionB} onChange={(e) => setOptionB(e.target.value)} required style={inputStyle} />
                    
                    <label>Option C:</label>
                    <input type="text" value={optionC} onChange={(e) => setOptionC(e.target.value)} required style={inputStyle} />
                    
                    <label>Option D:</label>
                    <input type="text" value={optionD} onChange={(e) => setOptionD(e.target.value)} required style={inputStyle} />
                    
                    <label>Correct Answer:</label>
                    <select value={correctAnswer} onChange={(e) => setCorrectAnswer(e.target.value)} style={inputStyle}>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                        <option value="D">D</option>
                    </select>

                    <label>Marks:</label>
                    <input type="number" value={marks} onChange={(e) => setMarks(e.target.value)} min="1" required style={inputStyle} />

                    <button type="submit" style={{ marginTop: '1M' }} disabled={loading}>
                        {loading ? 'Adding...' : 'Add Question'}
                    </button>
                    {success && <p style={{ color: 'green' }}>{success}</p>}
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                </form>
            </section>
        </div>
    );
};

export default AdminQuizDetail;