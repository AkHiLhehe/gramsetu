// src/services/api.js
import axios from 'axios';

const API_BASE_URL = (import.meta.env?.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// --- helpers to normalize tokens ---
const extractToken = (data) =>
  data?.access_token || data?.token || data?.jwt || null;

const extractUser = (data) =>
  data?.user || data?.data?.user || null;

// ---------- Auth with fallbacks ----------
export const authAPI = {
  // primary: /auth/login ; fallbacks: /login, /token
  login: async (credentials) => {
    const tries = [
      () => api.post('/auth/login', credentials),
      () => api.post('/login', credentials),
      () => api.post('/token', credentials), // common FastAPI OAuth route
    ];
    let lastErr;
    for (const t of tries) {
      try {
        const res = await t();
        return res;
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr;
  },

  // primary: /auth/signup ; fallbacks: /signup, /users/, /users/register
  signup: async (user) => {
    const tries = [
      () => api.post('/auth/signup', user),
      () => api.post('/signup', user),
      () => api.post('/users/', user),
      () => api.post('/users/register', user),
    ];
    let lastErr;
    for (const t of tries) {
      try {
        const res = await t();
        return res;
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr;
  },

  // expose helpers for AuthContext
  _extractToken: extractToken,
  _extractUser: extractUser,
};

export default api;
