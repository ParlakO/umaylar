// UI Redesign (Web): Geniş ekranlarda uygulama içeriğini ortalayan tema uyumlu kapsayıcı
import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useThemedStyles } from '../context/ThemeContext';

export default function WebContainer({ children, maxWidth = 960, style }) {
  const styles = useThemedStyles(createStyles);

  if (Platform.OS !== 'web') {
    return <View style={[styles.mobileFill, style]}>{children}</View>;
  }

  return (
    <View style={styles.webOuter}>
      <View style={[styles.webInner, { maxWidth }, style]}>{children}</View>
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    mobileFill: {
      flex: 1,
      backgroundColor: colors.background,
    },
    webOuter: {
      flex: 1,
      backgroundColor: colors.surfaceSoft,
      alignItems: 'center',
    },
    webInner: {
      flex: 1,
      width: '100%',
      backgroundColor: colors.background,
    },
  });
