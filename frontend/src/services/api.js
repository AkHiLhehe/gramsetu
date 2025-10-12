// frontend/src/services/api.js
import axios from 'axios';

// Vercel env in prod, localhost in dev
const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '');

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

/* ---------- Auth ---------- */
export const authAPI = {
  // expects { email, password }
  login: (credentials) => api.post('/auth/login', credentials),

  // expects { fullName, email, password, role } from the form
  // maps to backend keys { full_name, email, password, role }
  signup: ({ fullName, email, password, role }) =>
    api.post('/auth/signup', {
      email,
      password,
      full_name: fullName,
      role,
    }),
};

/* ---------- Analytics ---------- */
export const analyticsAPI = {
  getPricePrediction: (data) => api.post('/analytics/price-predict', data),
  getDiseasePrediction: (data) => api.post('/analytics/disease-predict', data),
  getWeatherAlerts: (data) => api.post('/analytics/weather-alerts', data),
  getCropRecommendations: (params) => api.get('/analytics/crop-recommendations', { params }),
  detectDiseaseFromImage: (formData) => api.post('/analytics/disease-detection-image', formData),
  getDashboard: (farmerId) => api.get(`/analytics/dashboard/${farmerId}`),
};

/* ---------- CRUDs ---------- */
export const farmerAPI = {
  getAll: () => api.get('/farmers/all'),
  create: (data) => api.post('/farmers/', data),
  update: (id, data) => api.put(`/farmers/${id}`, data),
  delete: (id) => api.delete(`/farmers/${id}`),
};

export const vendorAPI = {
  getAll: () => api.get('/vendors/all'),
  create: (data) => api.post('/vendors/', data),
  update: (id, data) => api.put(`/vendors/${id}`, data),
  delete: (id) => api.delete(`/vendors/${id}`),
};

export const cropAPI = {
  getAll: () => api.get('/crops/'),
  create: (data) => api.post('/crops/', data),
  update: (id, data) => api.put(`/crops/${id}`, data),
  delete: (id) => api.delete(`/crops/${id}`),
};

export const marketAPI = {
  getListings: (params) => api.get('/market/listings/enhanced', { params }),
  createListing: (data) => api.post('/market/listings', data),
  contactSeller: (listingId, message) => api.post(`/market/listings/${listingId}/contact`, { message }),
};

export const transactionAPI = {
  getAll: () => api.get('/transactions/'),
  create: (data) => api.post('/transactions/', data),
};

export const notificationAPI = {
  getAll: (userId) => api.get('/notifications/', { params: { user_id: userId } }),
  getUnreadCount: (userId) => api.get('/notifications/unread-count', { params: { user_id: userId } }),
  markAsRead: (notificationId) => api.post(`/notifications/mark-read/${notificationId}`),
  markAllAsRead: (userId) => api.post('/notifications/mark-all-read', { user_id: userId }),
  delete: (notificationId) => api.delete(`/notifications/${notificationId}`),
};

export default api;
