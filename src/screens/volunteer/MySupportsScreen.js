// W3 (List Rendering) & W6 (FlatList) - Gönüllünün üstlendiği destekler
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { useWishes } from '../../context/WishContext';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';

const SUPPORT_STATUS_META = {
  pending: { label: 'Yetkili Onayı Bekliyor', color: COLORS.warning, bg: COLORS.warningBg },
  approved: { label: 'Onaylandı / Süreçte', color: COLORS.info, bg: COLORS.infoBg },
  completed: { label: 'Gerçekleşti', color: COLORS.success, bg: COLORS.successBg },
};

export default function MySupportsScreen() {
  const { user } = useAuth();
  const { wishes, supports } = useWishes();

  const mySupports = supports.filter((s) => s.volunteerId === user?.id);

  return (
    <View style={styles.container}>
      <FlatList
        data={mySupports}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const wish = wishes.find((w) => w.id === item.wishId);
          const status = SUPPORT_STATUS_META[item.status] || SUPPORT_STATUS_META.pending;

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  title: {
    fontSize: 16,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginTop: SPACING.sm,
  },
  institution: {
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: SPACING.sm,
  },
  message: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
  date: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
});
