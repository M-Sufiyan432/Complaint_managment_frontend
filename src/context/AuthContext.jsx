import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { userService } from '../services/userService';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';
import api from '../services/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const {userData} = useSelector(state => state.user);
  useEffect(() => {
    // checkAuth();
  }, []);

  const checkAuth = async () => {
  try {
    const res = await api.get('/me'); // uses refresh token if needed
    dispatch(setUserData(res.data.user));
  } catch {
    dispatch(setUserData(null));
  } finally {
    setLoading(false);
  }
};


  const login = async (credentials) => {
    const response = await authService.login(credentials);
    console.log("userData",response.user);
    
    dispatch(setUserData(response.user));
    setLoading(false)
    return response;
  };

  const register = async (data) => {
    const response = await authService.register(data);
    dispatch(setUserData(response.user));
    setLoading(false)
    return response;
  };

  const logout = () => {
    authService.logout();
    dispatch(setUserData(null));
    setLoading(false)
  };

  const value = {
    userData,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!userData
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
