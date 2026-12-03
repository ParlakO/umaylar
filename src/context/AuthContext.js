// W3 (Context API & Hooks) - Kullanıcı oturumu ve rol yönetimi
import React, { createContext, useContext, useState } from 'react';
import { DEMO_USERS } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const loginAsRole = (role, customName = '') => {
    const matched = DEMO_USERS.find((u) => u.role === role);
    if (!matched) return;

    setUser({
      ...matched,
      name: customName.trim() ? customName.trim() : matched.name,
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginAsRole, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
