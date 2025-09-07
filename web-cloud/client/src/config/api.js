const getApiBaseUrl = () => {
  // Check if we're in development mode
  if (import.meta.env.DEV) {
    return 'http://localhost:5000/api';
  }
  
  // Production mode - use environment variable or fallback
  return 'https://vnr-ibt-potholemapper.onrender.com/api';
};

export const API_BASE = 'http://localhost:5000/api';

export const getAuthHeaders = (token) => {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

// Add error handling utility
export const handleApiError = (error, response) => {
  console.error('API Error:', error);
  
  if (response && !response.ok) {
    if (response.status === 401) {
      // Redirect to login or clear auth
      localStorage.removeItem('accessToken');
      window.location.href = '/';
    }
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  
  throw error;
};