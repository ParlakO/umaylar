// W3 (Providers) & W4 (Expo Root App) - Uygulama giriş noktası
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { WishProvider } from './src/context/WishContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <WishProvider>
          <StatusBar style="dark" />
          <RootNavigator />
        </WishProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
