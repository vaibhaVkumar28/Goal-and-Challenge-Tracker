import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// If env only contains host, ensure /api appended
if (!api.defaults.baseURL.endsWith('/api')) {
  api.defaults.baseURL = api.defaults.baseURL.replace(/\/$/, '') + '/api';
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
