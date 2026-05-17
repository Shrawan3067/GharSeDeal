'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { mockAPI } from '../lib/api';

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

  const login = useCallback(async (email, password) => {
    setError(null);
    try {
      const { token, user: u } = await mockAPI.login(email, password);
      localStorage.setItem('gharsedeal_token', token);
      localStorage.setItem('gharsedeal_user', JSON.stringify(u));
      setUser(u);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, []);

  const signup = useCallback(async (data) => {
    setError(null);
    try {
      const { token, user: u } = await mockAPI.signup(data);
      localStorage.setItem('gharsedeal_token', token);
      localStorage.setItem('gharsedeal_user', JSON.stringify(u));
      setUser(u);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, []);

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
