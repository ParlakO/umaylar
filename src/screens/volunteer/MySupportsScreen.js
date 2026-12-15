// W3 (List Rendering) & W6 (FlatList) - Gönüllünün üstlendiği destekler (Tema uyumlu)
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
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
    pending: { label: 'Yetkili Onayı Bekliyor', color: colors.warning, bg: colors.warningBg },
    approved: { label: 'Onaylandı / Süreçte', color: colors.primary, bg: colors.primaryLight },
    completed: { label: 'Gerçekleşti', color: colors.success, bg: colors.successBg },
  };

  const mySupports = supports.filter((s) => s.volunteerId === user?.id);

  return (
    <View style={styles.container}>
      <FlatList
        data={mySupports}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const wish = wishes.find((w) => w.id === item.wishId);
          const status = supportStatusMeta[item.status] || supportStatusMeta.pending;

          return (
            <View style={styles.card}>
              <Badge label={status.label} color={status.color} bg={status.bg} />
              <Text style={styles.title}>{wish ? wish.title : 'Hayal Kaydı'}</Text>
              <Text style={styles.institution}>
                {wish ? `${wish.institution} • ${wish.city}` : ''}
              </Text>
              <Text style={styles.message}>{item.message}</Text>
              <Text style={styles.date}>Tarih: {item.createdAt}</Text>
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
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.md,
      marginBottom: SPACING.md,
      borderWidth: 1,
      borderColor: colors.borderLight,
      ...SHADOWS.sm,
    },
    title: {
      fontSize: 16,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginTop: SPACING.sm,
    },
    institution: {
      fontSize: 13,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
      marginTop: 2,
      marginBottom: 8,
    },
    message: {
      fontSize: 14,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 20,
      marginBottom: 8,
    },
    date: {
      fontSize: 12,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
    },
  });
