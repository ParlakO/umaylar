// W3 (Props) & W4 (StyleSheet) - Tema uyumlu durum ve kategori etiketi
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FONTS, RADIUS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function Badge({ label, color, bg, style }) {
  const { colors } = useTheme();
  const resolvedColor = color || colors.primary;
  const resolvedBg = bg || colors.primaryLight;

  return (
    <View style={[styles.badge, { backgroundColor: resolvedBg }, style]}>
      <Text style={[styles.text, { color: resolvedColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
  },
});
