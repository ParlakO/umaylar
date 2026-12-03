// W3 (Conditional Rendering) & W6 (View/Text) - Boş liste ekranı
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../constants/theme';

export default function EmptyState({
  icon = 'sparkles-outline',
  title = 'Henüz kayıt yok',
  subtitle = 'Filtreleri değiştirerek tekrar deneyebilirsiniz.',
}) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={44} color={COLORS.textSecondary} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xl * 1.5,
    paddingHorizontal: SPACING.lg,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 20,
  },
});
