// src/contexts/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      if (token && userData) setUser(JSON.parse(userData));
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const res = await authAPI.login(credentials);
      const data = res.data || {};
      const token = authAPI._extractToken(data);
      if (!token) throw new Error('No token returned from API');

      localStorage.setItem('token', token);

      // Prefer user object from backend if present; else create minimal
      const userObj =
        authAPI._extractUser(data) || {
          id: data?.id || 1,
          email: credentials.email,
          full_name: data?.full_name || credentials.email?.split('@')[0],
          role: data?.role || 'farmer',
        };

      localStorage.setItem('user', JSON.stringify(userObj));
      setUser(userObj);
      return { success: true };
    } catch (error) {
      const msg = error.response?.data?.detail
        || error.response?.data?.message
        || error.message
        || 'Login failed';
      return { success: false, error: msg };
    }
  };

  const signup = async (payload) => {
    try {
      await authAPI.signup(payload);
      return { success: true };
    } catch (error) {
      const msg = error.response?.data?.detail
        || error.response?.data?.message
        || error.message
        || 'Signup failed';
      return { success: false, error: msg };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
