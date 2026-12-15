// W3 & W6 & W8 - Tema uyumlu boş liste ekranı
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SPACING } from '../constants/theme';
import { useTheme, useThemedStyles } from '../context/ThemeContext';

export default function EmptyState({
  icon = 'sparkles-outline',
  title = 'Henüz kayıt yok',
  subtitle = 'Filtreleri değiştirerek tekrar deneyebilirsiniz.',
  actionLabel,
  onAction,
}) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={44} color={colors.textSecondary} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {actionLabel && onAction ? (
        <TouchableOpacity style={styles.actionBtn} onPress={onAction} activeOpacity={0.8}>
          <Text style={styles.actionText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: SPACING.xl * 1.5,
      paddingHorizontal: SPACING.lg,
    },
    title: {
      fontSize: 17,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginTop: SPACING.sm,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 14,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      marginTop: 4,
      textAlign: 'center',
      lineHeight: 20,
    },
    actionBtn: {
      marginTop: SPACING.md,
      paddingHorizontal: 16,
      paddingVertical: 9,
      borderRadius: RADIUS.full,
      backgroundColor: colors.primaryLight,
    },
    actionText: {
      fontSize: 13,
      fontFamily: FONTS.bold,
      color: colors.primary,
    },
  });
