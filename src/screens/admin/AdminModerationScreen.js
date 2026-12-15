// W2 (Array filter/reduce) & W3 (State, Conditional Rendering) & W6 (FlatList)
import React from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { WISH_STATUS } from '../../constants/options';
import { useWishes } from '../../context/WishContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import Badge from '../../components/Badge';
import AppButton from '../../components/AppButton';
import EmptyState from '../../components/EmptyState';

export default function AdminModerationScreen() {
  const { wishes, approveWish, rejectWish } = useWishes();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const pendingWishes = wishes.filter((w) => w.status === WISH_STATUS.PENDING_APPROVAL);
  const openCount = wishes.filter((w) => w.status === WISH_STATUS.OPEN).length;
  const fulfilledCount = wishes.filter((w) => w.status === WISH_STATUS.FULFILLED).length;

  const handleApprove = (id) => {
    approveWish(id);
    Alert.alert('Yayınlandı', 'Hayal onaylandı ve gönüllülere açıldı.');
  };

  const handleReject = (id) => {
    rejectWish(id);
    Alert.alert('Reddedildi', 'Hayal yayına alınmadı.');
  };

  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{pendingWishes.length}</Text>
          <Text style={styles.statLabel}>Bekleyen</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: colors.primary }]}>{openCount}</Text>
          <Text style={styles.statLabel}>Açık</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: colors.success }]}>{fulfilledCount}</Text>
          <Text style={styles.statLabel}>Gerçekleşen</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Onay Bekleyen Hayaller</Text>

      <FlatList
        data={pendingWishes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Badge label="Onay Bekliyor" color={colors.warning} bg={colors.warningBg} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>
              {item.childAlias} • {item.institution} ({item.city})
            </Text>
            <Text style={styles.desc}>{item.description}</Text>

            <View style={styles.actions}>
              <AppButton
                title="Onayla"
                onPress={() => handleApprove(item.id)}
                style={{ flex: 1 }}
              />
              <AppButton
                title="Reddet"
                variant="danger"
                onPress={() => handleReject(item.id)}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="checkmark-done-circle-outline"
            title="Bekleyen kayıt yok"
            subtitle="Tüm hayaller incelendi."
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
    statsRow: {
      flexDirection: 'row',
      gap: 10,
      paddingHorizontal: SPACING.md,
      paddingTop: SPACING.md,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.surface,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.borderLight,
      ...SHADOWS.sm,
    },
    statNumber: {
      fontSize: 22,
      fontFamily: FONTS.bold,
      color: colors.warning,
    },
    statLabel: {
      fontSize: 12,
      fontFamily: FONTS.semiBold,
      color: colors.textSecondary,
      marginTop: 2,
    },
    sectionTitle: {
      fontSize: 16,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginHorizontal: SPACING.md,
      marginTop: SPACING.md,
      marginBottom: SPACING.xs,
    },
    listContent: {
      padding: SPACING.md,
      paddingBottom: SPACING.xl,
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
      fontSize: 17,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginTop: 8,
    },
    meta: {
      fontSize: 13,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
      marginTop: 2,
      marginBottom: 8,
    },
    desc: {
      fontSize: 14,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 20,
      marginBottom: SPACING.md,
    },
    actions: {
      flexDirection: 'row',
      gap: 10,
    },
  });
