// API Configuration
export const API_CONFIG = {
  baseURL: 'http://localhost:5004/api',
  timeout: 10000, // 10 seconds
  endpoints: {
    tasks: '/Task',
  },
} as const;
