import axios from 'axios';

// This connects your React app to your Spring Boot server on Port 8080
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

export default api;