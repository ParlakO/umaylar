// W3 (Context API, useEffect) & W7 (AsyncStorage) - Kalıcı oturum ve rol yönetimi
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEMO_USERS } from '../data/mockData';

const SESSION_STORAGE_KEY = '@umaylar_user_session';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Uygulama açıldığında AsyncStorage'daki önceki oturumu geri yükle
  useEffect(() => {
    let mounted = true;

    async function restoreSession() {
      try {
        const raw = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
        if (raw && mounted) {
          setUser(JSON.parse(raw));
        }
      } catch (err) {
        console.warn('Oturum okunamadı:', err);
      } finally {
        if (mounted) {
          setAuthLoading(false);
        }
      }
    }

    restoreSession();
    return () => {
      mounted = false;
    };
  }, []);

  const loginAsRole = async (role, customName = '', userId = null) => {
    const matched =
      (userId && DEMO_USERS.find((u) => u.id === userId && u.role === role)) ||
      DEMO_USERS.find((u) => u.role === role);
    if (!matched) return;

    const nextUser = {
      ...matched,
      name: customName.trim() ? customName.trim() : matched.name,
    };

    setUser(nextUser);
    try {
      await AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextUser));
    } catch (err) {
      console.warn('Oturum kaydedilemedi:', err);
    }
  };

  const logout = async () => {
    setUser(null);
    try {
      await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (err) {
      console.warn('Oturum silinemedi:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, authLoading, loginAsRole, logout }}>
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
