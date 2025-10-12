import { createContext, useContext, useEffect, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  // credentials: { email, password }
  const login = async (credentials) => {
    try {
      // Adjust endpoint/keys in services/api.js if your backend differs
      const data = await authAPI.login(credentials);

      // Support different token keys if your backend uses a different name
      const access_token =
        data.access_token || data.token || data?.access?.token;

      if (!access_token) {
        throw new Error('No access token in response');
      }

      localStorage.setItem('token', access_token);

      // Prefer backend user if provided
      const userData =
        data.user ??
        {
          id: 1,
          email: credentials.email,
          full_name: credentials.email.split('@')[0],
          role: 'farmer',
        };

      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Login failed' };
    }
  };

  // userData may include: { email, password, full_name, ... }
  const signup = async (userData) => {
    try {
      await authAPI.signup(userData);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Signup failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = { user, login, signup, logout, loading };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
