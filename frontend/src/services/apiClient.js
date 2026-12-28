import axios from 'axios';

/**
 * Central Axios HTTP client configured for the Spring Boot backend.
 * In Phase 1, services fall back to realistic mock data when USE_MOCK_API is true.
 * In Phase 2+, set VITE_USE_MOCK_API=false and start the Spring Boot server on :8080.
 */
export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('skillweave_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('skillweave_token');
      localStorage.removeItem('skillweave_user');
    }
    return Promise.reject(error);
  }
);

export function mockDelay(ms = 320) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default apiClient;
