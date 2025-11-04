import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { addQuestionToQuiz } from '../services/apiService';

const AdminQuizDetail = () => {
    // Get the 'quizId' from the URL (e.g., "2")
    const { quizId } = useParams();

    // State for the "Add Question" form
    const [text, setText] = useState('');
    const [marks, setMarks] = useState(1);
    const [correctAnswer, setCorrectAnswer] = useState('A');
    // We'll manage options as separate text fields for simplicity
    const [optionA, setOptionA] = useState('');
    const [optionB, setOptionB] = useState('');
    const [optionC, setOptionC] = useState('');
    const [optionD, setOptionD] = useState('');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAddQuestion = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        // 1. Format the options into the JSON our backend expects
        const options_json = {
            A: optionA,
            B: optionB,
            C: optionC,
            D: optionD,
        };

        // 2. Create the questionData payload
        const questionData = {
            text,
            options_json,
            correct_answer: correctAnswer,
            marks: parseInt(marks, 10),
        };

        try {
            // 3. Call the API
            await addQuestionToQuiz(quizId, questionData);
            setSuccess('Question added successfully!');
            
            // 4. Reset the form
            setText('');
            setOptionA('');
            setOptionB('');
            setOptionC('');
            setOptionD('');
            setMarks(1);
            setCorrectAnswer('A');

        } catch (err) {
            setError('Failed to add question. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const formStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        border: '1px solid #ccc',
        padding: '1rem',
        maxWidth: '600px',
    };
    
    const inputStyle = { width: '100%' };

    return (
        <div>
            <h2>Manage Quiz (ID: {quizId})</h2>
            <hr />

            {/* We'll add two more components here later: Assign Quiz and Results */}
            
            <section style={{ marginTop: '2rem' }}>
                <h3>Add a New Question</h3>
                <form onSubmit={handleAddQuestion} style={formStyle}>
                    <label>Question Text:</label>
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        required
                        style={inputStyle}
                    />
                    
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
                    <input
                        type="number"
                        value={marks}
                        onChange={(e) => setMarks(e.target.value)}
                        min="1"
                        required
                        style={inputStyle}
                    />

                    <button type="submit" style={{ marginTop: '1rem' }} disabled={loading}>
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