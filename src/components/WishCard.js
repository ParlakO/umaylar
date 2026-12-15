// Hayal kartı — hizalı ikon satırları, taşma korumalı kurum bilgisi ve tema uyumlu pro görünüm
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
        <View style={styles.cityRow}>
          <Ionicons name="location-outline" size={14} color={colors.primary} />
          <Text style={styles.cityText} numberOfLines={1}>
            {wish.city}
          </Text>
        </View>
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {wish.title}
      </Text>
      <Text style={styles.description} numberOfLines={2}>
        {wish.description}
      </Text>

      <View style={styles.metaRow}>
        <Badge label={dreamLabel} color={colors.accent} bg={colors.accentLight} />
        <Badge label={supportLabel} color={colors.primary} bg={colors.primaryLight} />
      </View>

      <View style={styles.footer}>
        <View style={styles.footerLeft}>
          <Ionicons name="person-outline" size={13} color={colors.textSecondary} />
          <Text style={styles.childText} numberOfLines={1}>
            {wish.childAlias}
          </Text>
        </View>
        <View style={styles.footerRight}>
          <Text style={styles.institutionText} numberOfLines={1} ellipsizeMode="tail">
            {wish.institution}
          </Text>
          <Ionicons name="chevron-forward" size={14} color={colors.muted} />
        </View>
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
      height: 156,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.sm + 2,
      backgroundColor: colors.border,
    },
    topRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8,
      marginBottom: SPACING.sm + 2,
    },
    cityRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      flexShrink: 1,
    },
    cityText: {
      fontSize: 13,
      fontFamily: FONTS.semiBold,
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
      marginBottom: SPACING.sm + 4,
    },
    metaRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: SPACING.sm + 4,
      flexWrap: 'wrap',
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      borderTopWidth: 1,
      borderTopColor: colors.borderLight,
      paddingTop: SPACING.sm + 2,
    },
    footerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      flexShrink: 0,
    },
    footerRight: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 4,
    },
    childText: {
      fontSize: 13,
      fontFamily: FONTS.semiBold,
      color: colors.text,
    },
    institutionText: {
      flexShrink: 1,
      fontSize: 12.5,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
      textAlign: 'right',
    },
  });
