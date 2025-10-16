import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Auth Context
const AuthContext = createContext();

// Custom Hook to use Auth
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on app start
  useEffect(() => {
    const storedUser = localStorage.getItem('restaurant_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (email, password) => {
    // Mock login - in real app, this would call your backend API
    const mockUser = {
      id: '1',
      email: email,
      restaurantName: 'Demo Restaurant',
      role: 'owner'
    };
    
    setUser(mockUser);
    localStorage.setItem('restaurant_user', JSON.stringify(mockUser));
    return mockUser;
  };

  // Register function
  const register = async (userData) => {
    // Mock registration - in real app, this would call your backend API
    const mockUser = {
      id: '1',
      ...userData,
      role: 'owner'
    };
    
    setUser(mockUser);
    localStorage.setItem('restaurant_user', JSON.stringify(mockUser));
    return mockUser;
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('restaurant_user');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;