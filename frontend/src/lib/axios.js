import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

export const axiosInstance = axios.create({
  baseURL: import.meta.env.MODE === "development" ? "http://localhost:5002/api" : BASE_URL,
  withCredentials: true,
  timeout: 30000, // 30 second timeout
  maxContentLength: Infinity,
  maxBodyLength: Infinity,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add request interceptor for debugging
axiosInstance.interceptors.request.use(
  (config) => {
    // Ensure withCredentials is always true
    config.withCredentials = true;
    
    // Only log in development mode
    if (import.meta.env.MODE === 'development') {
      console.log('Request being sent:', {
        url: config.url,
        method: config.method,
        headers: config.headers,
        withCredentials: config.withCredentials,
        data: config.data
      });
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
axiosInstance.interceptors.response.use(
  (response) => {
    // Only log in development mode
    if (import.meta.env.MODE === 'development') {
      console.log('Response received:', {
        status: response.status,
        headers: response.headers,
        data: response.data
      });
    }
    return response;
  },
  (error) => {
    // Always log errors, but with different detail levels
    if (import.meta.env.MODE === 'development') {
      console.error('Response error:', error.response ? {
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers
      } : error.message);
    } else {
      console.error('API Error:', error.message);
    }
    return Promise.reject(error);
  }
);