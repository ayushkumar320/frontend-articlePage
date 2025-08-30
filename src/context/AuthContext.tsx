import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AuthContextType, User } from '../types';
import { authAPI } from '../utils/api';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string, role: 'admin' | 'user'): Promise<boolean> => {
    try {
      setLoading(true);
      console.log('Attempting login with:', { email, role });
      const response = await authAPI.login(email, password, role);
      console.log('Login response:', response);
      
      // Handle different response structures
      if (response.success || response.token) {
        const userData = response.user || response.data?.user;
        const token = response.token || response.data?.token;
        
        console.log('Setting user data:', userData);
        console.log('Setting token:', token);
        
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        return true;
      }
      console.log('Login failed - no success flag or token');
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, role: 'admin' | 'user', name?: string): Promise<boolean> => {
    try {
      setLoading(true);
      console.log('Attempting registration with:', { email, role, name });
      const response = await authAPI.register(email, password, role, name);
      console.log('Registration response:', response);
      
      // Handle different response structures
      if (response.success || response.token) {
        const userData = response.user || response.data?.user;
        const token = response.token || response.data?.token;
        
        console.log('Setting user data:', userData);
        console.log('Setting token:', token);
        
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        return true;
      }
      console.log('Registration failed - no success flag or token');
      return false;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};