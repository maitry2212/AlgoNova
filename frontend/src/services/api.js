/**
 * Axios API instance with centralized configuration.
 * Environment-based API URL with error handling.
 */

import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 60000, // 60s timeout for LLM calls
});

// Response interceptor for centralized error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.detail || error.message || 'Something went wrong';

        if (error.response?.status === 404) {
            toast.error('Session not found. Please start a new session.');
        } else if (error.response?.status === 500) {
            toast.error(`Server error: ${message}`);
        } else if (error.code === 'ECONNABORTED') {
            toast.error('Request timed out. The AI is taking too long to respond.');
        } else if (!error.response) {
            toast.error('Cannot connect to server. Make sure the backend is running.');
        }

        return Promise.reject(error);
    }
);

// ===== Interview API =====

export const interviewAPI = {
    start: (topic, difficulty) =>
        api.post('/interview/start', { topic, difficulty }),

    submitCode: (sessionId, userCode) =>
        api.post('/interview/submit', { session_id: sessionId, user_code: userCode }),

    getHint: (sessionId) =>
        api.post('/interview/hint', { session_id: sessionId }),

    getSession: (sessionId) =>
        api.get(`/interview/session/${sessionId}`),

    listSessions: () =>
        api.get('/interview/sessions'),
};

// ===== DSA Practice API =====

export const dsaAPI = {
    start: (topic, difficulty) =>
        api.post('/dsa/start', { topic, difficulty }),

    submitAnswer: (sessionId, userAnswer) =>
        api.post('/dsa/submit', { session_id: sessionId, user_answer: userAnswer }),

    analyzeWeakness: (sessionId) =>
        api.post('/dsa/weakness', { session_id: sessionId }),

    getSession: (sessionId) =>
        api.get(`/dsa/session/${sessionId}`),

    listSessions: () =>
        api.get('/dsa/sessions'),
};

export default api;
