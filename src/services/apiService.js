// src/services/apiService.js

import axios from 'axios';

// 1. Create a base axios instance
const apiClient = axios.create({
    baseURL: 'http://127.0.0.1:8000', // Our FastAPI backend URL
    headers: {
        'Content-Type': 'application/json',
    },
});

// 2. Set up an interceptor to add the token to every request
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 3. Define all our API functions in one place

// == Auth ==
export const login = (email, password) => {
    return apiClient.post('/auth/login', { email, password });
};

export const getMe = () => {
    return apiClient.get('/auth/me');
};

export const register = (name, email, password, role) => {
    return apiClient.post('/auth/register', { name, email, password, role });
};

// == Admin: Quiz Management ==
export const createQuiz = (title) => {
    return apiClient.post('/quizzes/', { title });
};

export const addQuestionToQuiz = (quizId, questionData) => {
    return apiClient.post(`/quizzes/${quizId}/questions`, questionData);
};

export const assignQuizToStudent = (quizId, studentId) => {
    return apiClient.post(`/quizzes/${quizId}/assign`, { student_id: studentId });
};

export const getQuizResults = (quizId) => {
    return apiClient.get(`/quizzes/${quizId}/results`);
};

// == Student: Quiz Taking ==
export const getMyAssignedQuizzes = () => {
    return apiClient.get('/quizzes/assigned/me');
};

export const getQuizForAttempt = (assignmentId) => {
    return apiClient.get(`/quizzes/assigned/${assignmentId}`);
};

export const submitQuiz = (assignmentId, answers) => {
    return apiClient.post(`/quizzes/assigned/${assignmentId}/submit`, { answers });
};


export default apiClient;