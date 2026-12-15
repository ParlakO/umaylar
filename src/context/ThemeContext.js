// Aydınlık / Koyu tema yönetimi ve AsyncStorage kalıcılığı (Kırmızı renk paleti)
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DARK_COLORS, LIGHT_COLORS } from '../constants/theme';

const THEME_STORAGE_KEY = '@umaylar_theme_mode';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState('light');

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((saved) => {
        if (mounted && (saved === 'light' || saved === 'dark')) {
          setModeState(saved);
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  const setThemeMode = async (nextMode) => {
    const valid = nextMode === 'dark' ? 'dark' : 'light';
    setModeState(valid);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, valid);
    } catch {
      // Depolama hatasını sessizce yoksay
    }
  };

  const toggleTheme = () => setThemeMode(mode === 'dark' ? 'light' : 'dark');

  const isDark = mode === 'dark';
  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

  const value = useMemo(
    () => ({ mode, isDark, colors, setThemeMode, toggleTheme }),
    [mode, isDark, colors]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}

export function useThemedStyles(factory) {
  const { colors, isDark } = useTheme();
  return useMemo(() => factory(colors, isDark), [factory, colors, isDark]);
}
