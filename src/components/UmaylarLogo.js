// Umaylar koruyucu kanat / el motifi logosu (kırmızı tema uyumlu)
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { RADIUS, SHADOWS } from '../constants/theme';
import { useThemedStyles } from '../context/ThemeContext';

export default function UmaylarLogo({ size = 56, style }) {
  const styles = useThemedStyles(createStyles);
  const wingW = Math.round(size * 0.42);
  const wingH = Math.round(size * 0.24);
  const core = Math.round(size * 0.2);

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Umaylar logosu"
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.32),
        },
        style,
      ]}
    >
      <View
        style={[
          styles.wingLeft,
          {
            width: wingW,
            height: wingH,
            borderRadius: RADIUS.full,
            left: Math.round(size * 0.14),
            top: Math.round(size * 0.36),
          },
        ]}
      />
      <View
        style={[
          styles.wingRight,
          {
            width: wingW,
            height: wingH,
            borderRadius: RADIUS.full,
            right: Math.round(size * 0.14),
            top: Math.round(size * 0.36),
          },
        ]}
      />
      <View
        style={[
          styles.core,
          {
            width: core,
            height: core,
            borderRadius: RADIUS.full,
            top: Math.round(size * 0.22),
          },
        ]}
      />
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      ...SHADOWS.sm,
    },
    wingLeft: {
      position: 'absolute',
      backgroundColor: colors.white,
      transform: [{ rotate: '28deg' }],
      opacity: 0.95,
    },
    wingRight: {
      position: 'absolute',
      backgroundColor: colors.white,
      transform: [{ rotate: '-28deg' }],
      opacity: 0.95,
    },
    core: {
      position: 'absolute',
      backgroundColor: '#FFE4E8',
    },
  });
