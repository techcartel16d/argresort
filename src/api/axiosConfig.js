// src/api/axiosConfig.js
import axios from 'axios';
import { getItem } from '../utils/mmkvStorage'; // MMKV utility

// 👉 Use your local IP (Laravel running on --host=0.0.0.0)
const API_BASE_URL = 'https://pool.argresort.com/api/'; // Update as per your machine IP

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// 🔐 Request Interceptor: Add token from MMKV
api.interceptors.request.use(
  (config) => {
    const token = getItem('token'); // MMKV is synchronous
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🚨 Response Interceptor: Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Unauthorized: Invalid or expired token');
      // TODO: logout, navigate to login, etc.
    }
    return Promise.reject(error);
  }
);

export default api;
