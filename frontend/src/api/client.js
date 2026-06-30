import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message = err?.response?.data?.error || err?.message || 'Network error — is the backend running?';
    return Promise.reject(new Error(message));
  }
);

export const setAuthToken = (token) => {
  if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete api.defaults.headers.common['Authorization'];
};

export const fetchNodes = () => api.get('/nodes');
export const fetchEdges = () => api.get('/edges');
export const fetchRoute = (source, destination, userId = null, algorithm = 'dijkstra', trafficMode = 'clear') =>
  api.post('/route', { source, destination, userId, algorithm, trafficMode });
export const fetchGrokGuide = (source, destination, distanceKm, travelTimeMin, trafficMode, algorithm, path) =>
  api.post('/grok-guide', { source, destination, distanceKm, travelTimeMin, trafficMode, algorithm, path });
export const compareRoutes = (source, destination, trafficMode = 'clear') =>
  api.post('/compare', { source, destination, trafficMode });

export const apiLogin  = (email, password) => api.post('/auth/login', { email, password });
export const apiSignup = (name, email, password) => api.post('/auth/signup', { name, email, password });
export const apiCheckSession = () => api.get('/auth/me');
export const fetchUserHistory = (userId) => api.get(`/user/${userId}/history`);
export const clearUserHistory = (userId) => api.delete(`/user/${userId}/history`);

export default api;
