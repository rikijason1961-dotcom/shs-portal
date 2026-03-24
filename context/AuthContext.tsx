import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthState, UserRole, Student, Faculty } from '../types';
import { AuthService } from '../services/authService';

interface AuthContextType extends AuthState {
  login: (email: string, password?: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: User | Student | Faculty) => void;
  isInitialized: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    token: null,
  });
  const [isInitialized, setIsInitialized] = useState(false);

  // Persist auth state (simulate session)
  useEffect(() => {
    const storedUser = localStorage.getItem('umu_user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setState({
          user,
          isAuthenticated: true,
          token: 'mock-jwt-token',
        });
      } catch (e) {
        console.error("Failed to parse stored user", e);
        localStorage.removeItem('umu_user');
      }
    }
    setIsInitialized(true);
  }, []);

  const login = async (email: string, password?: string) => {
    try {
      const user = await AuthService.login(email, password);
      localStorage.setItem('umu_user', JSON.stringify(user));
      setState({
        user,
        isAuthenticated: true,
        token: 'mock-jwt-token',
      });
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('umu_user');
    setState({
      user: null,
      isAuthenticated: false,
      token: null,
    });
  };

  const updateUser = (user: User | Student | Faculty) => {
    try {
      localStorage.setItem('umu_user', JSON.stringify(user));
      setState(prev => ({
        ...prev,
        user
      }));
    } catch (e) {
      console.error("Failed to update user in localStorage", e);
      // Still update state so the UI reflects changes even if persistence fails
      setState(prev => ({
        ...prev,
        user
      }));
    }
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, updateUser, isInitialized }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};