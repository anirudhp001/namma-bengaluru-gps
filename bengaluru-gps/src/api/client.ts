import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message = err?.response?.data?.error || err?.message || 'Network error — is the backend running?';
    return Promise.reject(new Error(message));
  }
);

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export const fetchNodes = () => api.get('/nodes');

export const fetchRoute = (
  source: string,
  destination: string,
  userId: string | null = null,
  algorithm: string = 'dijkstra',
  trafficMode: string = 'clear'
) => api.post('/route', { source, destination, userId, algorithm, trafficMode });

export const fetchGrokGuide = (
  source: string,
  destination: string,
  distanceKm: number,
  travelTimeMin: number,
  trafficMode: string,
  algorithm: string,
  path: string[]
) => api.post('/grok-guide', { source, destination, distanceKm, travelTimeMin, trafficMode, algorithm, path });

export const compareRoutes = (
  source: string,
  destination: string,
  trafficMode: string = 'clear'
) => api.post('/compare', { source, destination, trafficMode });

export const apiLogin = (email: string, password: string) =>
  api.post('/auth/login', { email, password });

export const apiSignup = (name: string, email: string, password: string) =>
  api.post('/auth/signup', { name, email, password });

export const apiCheckSession = () => api.get('/auth/me');

export const fetchUserHistory = (userId: string) => api.get(`/user/${userId}/history`);

export const clearUserHistory = (userId: string) => api.delete(`/user/${userId}/history`);

export default api;
