// W8: İnternet yok, hata ve uyarı durumları için tema uyumlu ortak bildirim bileşeni
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SPACING } from '../constants/theme';
import { useTheme, useThemedStyles } from '../context/ThemeContext';

export default function StatusBanner({
  variant = 'error',
  title,
  message,
  onRetry,
  retryLabel = 'Tekrar Dene',
  style,
}) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const variants = {
    error: {
      bg: colors.dangerBg,
      color: colors.danger,
      icon: 'alert-circle-outline',
    },
    offline: {
      bg: colors.warningBg,
      color: colors.warning,
      icon: 'cloud-offline-outline',
    },
    info: {
      bg: colors.infoBg,
      color: colors.info,
      icon: 'information-circle-outline',
    },
  };

  const theme = variants[variant] || variants.error;

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }, style]}>
      <Ionicons name={theme.icon} size={20} color={theme.color} style={styles.icon} />
      <View style={styles.body}>
        {title ? <Text style={[styles.title, { color: theme.color }]}>{title}</Text> : null}
        {message ? <Text style={styles.message}>{message}</Text> : null}
        {onRetry ? (
          <TouchableOpacity onPress={onRetry} style={styles.retryBtn} activeOpacity={0.75}>
            <Ionicons name="refresh-outline" size={14} color={theme.color} />
            <Text style={[styles.retryText, { color: theme.color }]}>{retryLabel}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      borderRadius: RADIUS.md,
      padding: SPACING.sm + 2,
      marginBottom: SPACING.md,
    },
    icon: {
      marginTop: 2,
      marginRight: SPACING.sm,
    },
    body: {
      flex: 1,
    },
    title: {
      fontSize: 13,
      fontFamily: FONTS.bold,
      marginBottom: 2,
    },
    message: {
      fontSize: 13,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 18,
    },
    retryBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      marginTop: 6,
      gap: 4,
    },
    retryText: {
      fontSize: 13,
      fontFamily: FONTS.bold,
    },
  });
