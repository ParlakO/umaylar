// W3 (Providers), W4 (Expo Root App) & W9 (LanguageProvider) - Uygulama giriş noktası
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageProvider } from './src/context/LanguageContext';
import { AuthProvider } from './src/context/AuthContext';
import { WishProvider } from './src/context/WishContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <LanguageProvider>
        <AuthProvider>
          <WishProvider>
            <StatusBar style="dark" />
            <RootNavigator />
          </WishProvider>
        </AuthProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
