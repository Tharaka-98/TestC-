import axios, { type AxiosError } from 'axios';

/**
 * Extracts a user-friendly error message from various error types
 */
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      // Server responded with error
      return error.response.data?.message || error.response.data || error.message;
    } else if (error.request) {
      return 'Network error - please check your connection';
    }
  }
  return error instanceof Error ? error.message : 'An unknown error occurred';
}

/**
 * Handles HTTP error status codes
 */
export function handleHttpError(error: AxiosError): void {
  if (error.response) {
    const status = error.response.status;
    switch (status) {
      case 401:
        // Unauthorized - redirect to login
        console.error('Unauthorized access');
        // You can add redirect logic here
        // router.push('/login');
        break;
      case 403:
        console.error('Forbidden - insufficient permissions');
        break;
      case 404:
        console.error('Resource not found');
        break;
      case 500:
        console.error('Server error');
        break;
      default:
        console.error(`HTTP error: ${status}`);
    }
  } else if (error.request) {
    // Request made but no response received
    console.error('Network error - no response from server');
  } else {
    // Something else happened
    console.error('Error:', error.message);
  }
}
