// Gönüllünün üstlendiği destekler — tema uyumlu, taşma korumalı temiz kart düzeni
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { useWishes } from '../../context/WishContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';

export default function MySupportsScreen() {
  const { user } = useAuth();
  const { wishes, supports } = useWishes();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const supportStatusMeta = {
    pending: { label: 'Onay Bekliyor', color: colors.warning, bg: colors.warningBg },
    approved: { label: 'Onaylandı / Süreçte', color: colors.primary, bg: colors.primaryLight },
    completed: { label: 'Gerçekleşti', color: colors.success, bg: colors.successBg },
    rejected: { label: 'Reddedildi', color: colors.danger, bg: colors.dangerBg },
  };

  const mySupports = supports.filter((s) => s.volunteerId === user?.id);

  return (
    <View style={styles.container}>
      <FlatList
        data={mySupports}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const wish = wishes.find((w) => w.id === item.wishId);
          const status = supportStatusMeta[item.status] || supportStatusMeta.pending;

          return (
            <View style={styles.card}>
              <View style={styles.topRow}>
                <Badge label={status.label} color={status.color} bg={status.bg} />
                <Text style={styles.date}>{item.createdAt}</Text>
              </View>
              <Text style={styles.title}>{wish ? wish.title : 'Hayal Kaydı'}</Text>
              {wish ? (
                <View style={styles.instRow}>
                  <Ionicons name="business-outline" size={14} color={colors.textSecondary} />
                  <Text style={styles.institution} numberOfLines={2}>
                    {wish.institution} • {wish.city}
                  </Text>
                </View>
              ) : null}
              <Text style={styles.message}>{item.message}</Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="Henüz bir destek teklifiniz yok"
            subtitle="Hayaller sekmesinden bir çocuğun hayalini inceleyip üstlenebilirsiniz."
          />
        }
      />
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    listContent: {
      padding: SPACING.md,
      paddingBottom: SPACING.xl + 8,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.md + 2,
      marginBottom: SPACING.md,
      borderWidth: 1,
      borderColor: colors.borderLight,
      ...SHADOWS.sm,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    title: {
      fontSize: 16.5,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginBottom: 6,
    },
    instRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginBottom: 8,
    },
    institution: {
      flex: 1,
      fontSize: 13,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
    },
    message: {
      fontSize: 14,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 20,
      paddingTop: 8,
      borderTopWidth: 1,
      borderTopColor: colors.borderLight,
    },
    date: {
      fontSize: 12,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
    },
  });
