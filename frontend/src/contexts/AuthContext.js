import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(!!token);

  useEffect(() => {
    if (token) {
      authAPI.me()
        .then(({ data }) => setUser(data))
        .catch(() => {
          localStorage.removeItem('token');
          setToken(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = useCallback((email, password) => {
    return authAPI.login({ email, password }).then(({ data }) => {
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
      return data;
    });
  }, []);

  const register = useCallback((name, email, password, password_confirmation) => {
    return authAPI.register({ name, email, password, password_confirmation }).then(({ data }) => {
      return data;
    });
  }, []);

  const logout = useCallback(() => {
    return authAPI.logout().then(() => {
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
