import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { apiLogin, apiSignup, apiCheckSession, setAuthToken } from '../api/client';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  signup: (name: string, email: string, password: string) => Promise<AuthUser>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('nb_gps_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initSession() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        setAuthToken(token);
        const data: any = await apiCheckSession();
        if (data.success) {
          setUser(data.user);
        } else {
          localStorage.removeItem('nb_gps_token');
          setToken(null);
          setAuthToken(null);
        }
      } catch (err: any) {
        console.error('Session initialization failed:', err.message);
      } finally {
        setLoading(false);
      }
    }
    initSession();
  }, [token]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const data: any = await apiLogin(email, password);
      if (data.success) {
        localStorage.setItem('nb_gps_token', data.token);
        setAuthToken(data.token);
        setToken(data.token);
        setUser(data.user);
        return data.user;
      }
      throw new Error('Login failed');
    } catch (err: any) {
      throw new Error(err.message || 'Login failed.');
    }
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    try {
      const data: any = await apiSignup(name, email, password);
      if (data.success) {
        localStorage.setItem('nb_gps_token', data.token);
        setAuthToken(data.token);
        setToken(data.token);
        setUser(data.user);
        return data.user;
      }
      throw new Error('Signup failed');
    } catch (err: any) {
      throw new Error(err.message || 'Sign up failed.');
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('nb_gps_token');
    setAuthToken(null);
    setToken(null);
    setUser(null);
  }, []);

  const value: AuthContextType = {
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
