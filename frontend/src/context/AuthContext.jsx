import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { apiLogin, apiSignup, apiCheckSession, setAuthToken } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('nb_gps_token'));
  const [loading, setLoading] = useState(true);

  // Initialize session from stored token
  useEffect(() => {
    async function initSession() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        setAuthToken(token);
        const data = await apiCheckSession();
        if (data.success) {
          setUser(data.user);
        } else {
          // Token invalid
          localStorage.removeItem('nb_gps_token');
          setToken(null);
          setAuthToken(null);
        }
      } catch (err) {
        console.error('Session initialization failed:', err.message);
        // Retain token but don't log in (network error, etc)
      } finally {
        setLoading(false);
      }
    }
    initSession();
  }, [token]);

  const login = useCallback(async (email, password) => {
    try {
      const data = await apiLogin(email, password);
      if (data.success) {
        localStorage.setItem('nb_gps_token', data.token);
        setAuthToken(data.token);
        setToken(data.token);
        setUser(data.user);
        return data.user;
      }
    } catch (err) {
      throw new Error(err.message || 'Login failed.');
    }
  }, []);

  const signup = useCallback(async (name, email, password) => {
    try {
      const data = await apiSignup(name, email, password);
      if (data.success) {
        localStorage.setItem('nb_gps_token', data.token);
        setAuthToken(data.token);
        setToken(data.token);
        setUser(data.user);
        return data.user;
      }
    } catch (err) {
      throw new Error(err.message || 'Sign up failed.');
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('nb_gps_token');
    setAuthToken(null);
    setToken(null);
    setUser(null);
  }, []);

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
