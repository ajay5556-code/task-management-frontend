import { createContext, useContext, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem('token')
  );

  // Login API
  const login = async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password,
    });

    const receivedToken = response.data.token;

    localStorage.setItem('token', receivedToken);
    setToken(receivedToken);

    return response.data;
  };

  // Register API
  const register = async (name, email, password) => {
    const response = await api.post('/auth/register', {
      name,
      email,
      password,
    });

    return response.data;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: Boolean(token),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Context use karne ke liye custom hook
export function useAuth() {
  return useContext(AuthContext);
}