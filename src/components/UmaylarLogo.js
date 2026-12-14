// UI Redesign: "sparkles" ikonu yerine Umaylar koruyucu kanat / el motifi logosu
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SHADOWS } from '../constants/theme';

export default function UmaylarLogo({ size = 56, style }) {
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
      {/* Sol koruyucu kanat / el kavisi */}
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
      {/* Sağ koruyucu kanat / el kavisi */}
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
      {/* Merkez sıcak umut noktası */}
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

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    ...SHADOWS.sm,
  },
  wingLeft: {
    position: 'absolute',
    backgroundColor: COLORS.white,
    transform: [{ rotate: '28deg' }],
    opacity: 0.95,
  },
  wingRight: {
    position: 'absolute',
    backgroundColor: COLORS.white,
    transform: [{ rotate: '-28deg' }],
    opacity: 0.95,
  },
  core: {
    position: 'absolute',
    backgroundColor: COLORS.accent,
  },
});
