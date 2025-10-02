// src/services/api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api'; // Ajusta la URL

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Opcional: Interceptor para agregar token de autenticación
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token'); // O donde guardes el token
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

export default api;