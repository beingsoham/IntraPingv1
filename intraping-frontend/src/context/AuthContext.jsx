import {  useState } from 'react';
import api from '../api/axios';
import AuthContext from './createContext';

// ✅ CREATE CONTEX

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    const t = localStorage.getItem('token');
    if (t) {
      api.defaults.headers.common['Authorization'] = `Bearer ${t}`;
    }
    return t;
  });

  // ✅ Generic login (used by student & teacher)
  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
    setToken(newToken);
  };

  // ✅ Student login (temporary simple version)
  const studentLogin = async () => {
    const res = await api.post('/auth/student/login');
    login(res.data.token);
  };

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        studentLogin,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
