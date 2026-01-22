import axios, { type AxiosInstance, type AxiosError } from 'axios';
import { API_CONFIG } from '../config/api.config';
import { handleHttpError } from '../utils/errorHandler';

/**
 * Creates and configures the Axios instance for API requests
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: API_CONFIG.timeout,
});

/**
 * Request interceptor
 * Use this to add auth tokens, logging, or modify requests before they're sent
 */
apiClient.interceptors.request.use(
  (config) => {
    // Add authentication token if available
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    // Add request logging in development
    if (import.meta.env.DEV) {
      console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor
 * Handles errors globally and processes responses
 */
apiClient.interceptors.response.use(
  (response) => {
    // Add response logging in development
    if (import.meta.env.DEV) {
      console.log(`[API Response] ${response.config.method?.toUpperCase()} ${response.config.url}`, response.data);
    }
    return response;
  },
  (error: AxiosError) => {
    // Handle common errors globally
    handleHttpError(error);
    return Promise.reject(error);
  }
);
