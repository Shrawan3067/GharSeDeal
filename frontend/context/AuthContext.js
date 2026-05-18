'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check for stored auth only on client side
    const stored = localStorage.getItem('gharsedeal_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (phone, password) => {
    setError(null);
    try {
      const response = await api.post('/auth/login', { phone, password });
      const { accessToken, user: u } = response.data.data;
      localStorage.setItem('gharsedeal_token', accessToken);
      localStorage.setItem('gharsedeal_user', JSON.stringify(u));
      setUser(u);
      return { success: true };
    } catch (err) {
      const errMsg = err.response?.data?.error || err.response?.data?.message || err.message;
      setError(errMsg);
      return { success: false, error: errMsg };
    }
  }, []);

  const signup = useCallback(async (data) => {
    setError(null);
    try {
      const response = await api.post('/auth/register', data);
      const registerRes = response.data;
      
      // Instantly log in user after signing up successfully
      const loginRes = await login(data.phone, data.password);
      if (loginRes.success) {
        return { success: true, message: registerRes.message };
      }
      return { success: true, message: registerRes.message, requiresLogin: true };
    } catch (err) {
      const errMsg = err.response?.data?.error || err.response?.data?.message || err.message;
      setError(errMsg);
      return { success: false, error: errMsg };
    }
  }, [login]);

  const logout = useCallback(() => {
    localStorage.removeItem('gharsedeal_token');
    localStorage.removeItem('gharsedeal_user');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, error, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used inside AuthProvider');
  return ctx;
};

export default AuthContext;
