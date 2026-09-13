import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api/client';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('emp360_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('emp360_token') || null;
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('emp360_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('emp360_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('emp360_token', token);
    } else {
      localStorage.removeItem('emp360_token');
    }
  }, [token]);

  const login = async (identifier, password) => {
    setLoading(true);
    try {
      const res = await api.auth.login(identifier, password);
      const userRole = res.role || 'employee';
      const userData = {
        username: res.data?.username || identifier,
        name: res.data?.name || res.data?.username || identifier,
        email: res.data?.email || `${identifier}@emp360.com`,
        role: userRole.toLowerCase(),
        id: res.data?.id,
        department: res.data?.department || res.data?.departmant || ''
      };
      setUser(userData);
      setToken(res.token);
      return { success: true, user: userData };
    } catch (err) {
      return { success: false, error: err.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('emp360_user');
    localStorage.removeItem('emp360_token');
  };

  // Switch role by authenticating with real backend credentials
  const switchRole = async (newRole) => {
    if (newRole === 'admin') {
      return await login('admin', 'admin123');
    } else if (newRole === 'manager') {
      return await login('manager1', 'manager123');
    } else if (newRole === 'employee') {
      return await login('john_doe', 'john123');
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
