// W3 (Components & Props) & W6 (TouchableOpacity, View, Text) - Tema uyumlu hayal kartı
import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../constants/theme';
import { getStatusMeta } from '../constants/options';
import { useTheme, useThemedStyles } from '../context/ThemeContext';
import Badge from './Badge';

export default function WishCard({ wish, onPress }) {
  const { colors, isDark } = useTheme();
  const styles = useThemedStyles(createStyles);
  const statusInfo = getStatusMeta(wish.status, isDark);
  const dreamLabel = wish.dreamType === 'item' ? 'Eşya Hayali' : 'Deneyim Hayali';
  const supportLabel = wish.supportType === 'material' ? 'Maddi Destek' : 'Manevi Destek';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${wish.title}, ${wish.city}, ${statusInfo.label}`}
      style={styles.card}
    >
      {wish.photoUri ? (
        <Image source={{ uri: wish.photoUri }} style={styles.photo} resizeMode="cover" />
      ) : null}
      <View style={styles.topRow}>
        <Badge label={statusInfo.label} color={statusInfo.color} bg={statusInfo.bg} />
        <Text style={styles.cityText}>
          <Ionicons name="location-outline" size={13} color={colors.textSecondary} /> {wish.city}
        </Text>
      </View>

      <Text style={styles.title}>{wish.title}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {wish.description}
      </Text>

      <View style={styles.metaRow}>
        <Badge label={dreamLabel} color={colors.accent} bg={colors.accentLight} />
        <Badge label={supportLabel} color={colors.primary} bg={colors.primaryLight} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.childText}>{wish.childAlias}</Text>
        <Text style={styles.institutionText}>{wish.institution}</Text>
      </View>
    </TouchableOpacity>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.md + 2,
      marginBottom: SPACING.md,
      borderWidth: 1,
      borderColor: colors.borderLight,
      ...SHADOWS.sm,
    },
    photo: {
      width: '100%',
      height: 150,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.sm,
      backgroundColor: colors.border,
    },
    topRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING.sm,
    },
    cityText: {
      fontSize: 13,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
    },
    title: {
      fontSize: 17,
      fontFamily: FONTS.bold,
      color: colors.text,
      lineHeight: 23,
      marginBottom: 6,
    },
    description: {
      fontSize: 14,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      lineHeight: 21,
      marginBottom: SPACING.sm + 2,
    },
    metaRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: SPACING.sm + 2,
      flexWrap: 'wrap',
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderTopWidth: 1,
      borderTopColor: colors.borderLight,
      paddingTop: SPACING.sm,
    },
    childText: {
      fontSize: 13,
      fontFamily: FONTS.semiBold,
      color: colors.text,
    },
    institutionText: {
      fontSize: 13,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
    },
  });
