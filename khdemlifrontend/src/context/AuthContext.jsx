import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuthStatus = async () => {
    try {
      // Send HTTPOnly cookie implicitly
      const response = await axios.get('http://localhost:2999/api/users/me', {
        withCredentials: true
      });
      
      // Support for both { user } and { user, profile } backend response schemas
      if (response.data.user) {
        setUser(response.data.user);
       
        setUserProfile(response.data.profile || null);
      } else {
        setUser(response.data);
        setUserProfile(null);
      }
    } catch (error) {
      setUser(null);
      setUserProfile(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      await axios.post('http://localhost:2999/api/users/logout', {}, { withCredentials: true });
      setUser(null);
      setUserProfile(null);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, userProfile, isLoading, login, logout, checkAuthStatus }}>
      {children}
    </AuthContext.Provider>
  );
};
