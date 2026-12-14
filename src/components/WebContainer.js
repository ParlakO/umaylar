// UI Redesign (Web): Geniş ekranlarda uygulama içeriğini ortalayan max-width kapsayıcı
import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { COLORS } from '../constants/theme';

export default function WebContainer({ children, maxWidth = 960, style }) {
  if (Platform.OS !== 'web') {
    return <View style={[styles.mobileFill, style]}>{children}</View>;
  }

  return (
    <View style={styles.webOuter}>
      <View style={[styles.webInner, { maxWidth }, style]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  mobileFill: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  webOuter: {
    flex: 1,
    backgroundColor: COLORS.surfaceSoft,
    alignItems: 'center',
  },
  webInner: {
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.background,
  },
});
