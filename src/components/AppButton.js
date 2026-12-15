// W3 (Props) & W6 (TouchableOpacity) - Tema uyumlu tekrar kullanılabilir buton bileşeni
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../constants/theme';
import { useThemedStyles } from '../context/ThemeContext';

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  accessibilityLabel,
  accessibilityHint,
  style,
}) {
  const styles = useThemedStyles(createStyles);
  const isSecondary = variant === 'secondary';
  const isDanger = variant === 'danger';
  const isOutline = variant === 'outline';

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      style={[
        styles.button,
        isSecondary && styles.secondary,
        isDanger && styles.danger,
        isOutline && styles.outline,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.text, isOutline && styles.outlineText]}>{title}</Text>
    </TouchableOpacity>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    button: {
      backgroundColor: colors.primary,
      paddingVertical: 14,
      paddingHorizontal: SPACING.md,
      borderRadius: RADIUS.md,
      alignItems: 'center',
      justifyContent: 'center',
      ...SHADOWS.sm,
    },
    secondary: {
      backgroundColor: colors.accent,
    },
    danger: {
      backgroundColor: colors.danger,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: colors.primary,
    },
    disabled: {
      opacity: 0.5,
    },
    text: {
      color: colors.white,
      fontSize: 15,
      fontFamily: FONTS.semiBold,
    },
    outlineText: {
      color: colors.primary,
    },
  });
