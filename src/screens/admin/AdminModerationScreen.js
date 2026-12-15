// Admin Moderasyon Ekranı: Hayal istekleri ve gönüllü destek talepleri için Onayla / Reddet yönetimi
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { getStatusMeta, WISH_STATUS } from '../../constants/options';
import { useWishes } from '../../context/WishContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';

export default function AdminModerationScreen() {
  const { wishes, supports, approveWish, rejectWish, approveSupport, rejectSupport } = useWishes();
  const { colors, isDark } = useTheme();
  const styles = useThemedStyles(createStyles);

  const [activeTab, setActiveTab] = useState('wishes'); // 'wishes' | 'supports' | 'history'
  const [feedback, setFeedback] = useState(null);

  const pendingWishes = useMemo(
    () => wishes.filter((w) => w.status === WISH_STATUS.PENDING_APPROVAL),
    [wishes]
  );
  const pendingSupports = useMemo(
    () => supports.filter((s) => s.status === 'pending'),
    [supports]
  );
  const moderatedWishes = useMemo(
    () =>
      wishes.filter(
        (w) =>
          w.status === WISH_STATUS.OPEN ||
          w.status === WISH_STATUS.REJECTED ||
          w.status === WISH_STATUS.FULFILLED
      ),
    [wishes]
  );

  const openCount = wishes.filter((w) => w.status === WISH_STATUS.OPEN).length;
  const fulfilledCount = wishes.filter((w) => w.status === WISH_STATUS.FULFILLED).length;
  const totalPending = pendingWishes.length + pendingSupports.length;

  const showToast = (type, title, message) => {
    setFeedback({ type, title, message });
    if (Platform.OS !== 'web') {
      Alert.alert(title, message);
    }
  };

  const handleApproveWish = (wish) => {
    approveWish(wish.id);
    showToast('success', 'Hayal Onaylandı', `"${wish.title}" gönüllülere açıldı.`);
  };

  const handleRejectWish = (wish) => {
    rejectWish(wish.id);
    showToast('danger', 'Hayal Reddedildi', `"${wish.title}" yayına alınmadı.`);
  };

  const handleApproveSupport = (sup) => {
    approveSupport(sup.id);
    showToast('success', 'Destek Onaylandı', `${sup.volunteerName} adlı gönüllünün desteği onaylandı.`);
  };

  const handleRejectSupport = (sup) => {
    rejectSupport(sup.id);
    showToast('danger', 'Destek Reddedildi', `${sup.volunteerName} talebi reddedildi; hayal tekrar açıldı.`);
  };

  const renderWishCard = ({ item }) => {
    const isPending = item.status === WISH_STATUS.PENDING_APPROVAL;
    const statusInfo = getStatusMeta(item.status, isDark);

    return (
      <View style={styles.card}>
        <View style={styles.cardTopRow}>
          <Badge label={statusInfo.label} color={statusInfo.color} bg={statusInfo.bg} />
          <Text style={styles.dateText}>{item.createdAt}</Text>
        </View>

        <Text style={styles.title}>{item.title}</Text>

        <View style={styles.metaBlock}>
          <View style={styles.metaLine}>
            <Ionicons name="person-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.metaText}>{item.childAlias}</Text>
          </View>
          <View style={styles.metaLine}>
            <Ionicons name="business-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.metaText} numberOfLines={2}>
              {item.institution} ({item.city})
            </Text>
          </View>
        </View>

        <Text style={styles.desc}>{item.description}</Text>

        {isPending ? (
          <View style={styles.actionsRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleApproveWish(item)}
              accessibilityRole="button"
              accessibilityLabel={`${item.title} hayalini onayla`}
              style={[styles.actionBtn, styles.approveBtn]}
            >
              <Ionicons name="checkmark-circle-outline" size={18} color={colors.white} />
              <Text style={styles.approveBtnText}>Onayla</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleRejectWish(item)}
              accessibilityRole="button"
              accessibilityLabel={`${item.title} hayalini reddet`}
              style={[styles.actionBtn, styles.rejectBtn]}
            >
              <Ionicons name="close-circle-outline" size={18} color={colors.danger} />
              <Text style={styles.rejectBtnText}>Reddet</Text>
            </TouchableOpacity>
          </View>
        ) : item.status === WISH_STATUS.REJECTED ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => handleApproveWish(item)}
            style={[styles.actionBtn, styles.restoreBtn]}
          >
            <Ionicons name="refresh-outline" size={16} color={colors.primary} />
            <Text style={styles.restoreBtnText}>Tekrar Onayla ve Yayınla</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    );
  };

  const renderSupportCard = ({ item }) => {
    const wish = wishes.find((w) => w.id === item.wishId);
    return (
      <View style={styles.card}>
        <View style={styles.cardTopRow}>
          <Badge label="Destek Onayı Bekliyor" color={colors.warning} bg={colors.warningBg} />
          <Text style={styles.dateText}>{item.createdAt}</Text>
        </View>

        <Text style={styles.title}>{wish ? wish.title : 'Hayal Destek Talebi'}</Text>

        <View style={styles.metaBlock}>
          <View style={styles.metaLine}>
            <Ionicons name="heart-outline" size={14} color={colors.primary} />
            <Text style={styles.metaText}>
              {item.volunteerName} • {item.contactNote}
            </Text>
          </View>
          {wish ? (
            <View style={styles.metaLine}>
              <Ionicons name="business-outline" size={14} color={colors.textSecondary} />
              <Text style={styles.metaText} numberOfLines={2}>
                {wish.institution} ({wish.city})
              </Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.desc}>{item.message}</Text>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => handleApproveSupport(item)}
            accessibilityRole="button"
            accessibilityLabel="Destek talebini onayla"
            style={[styles.actionBtn, styles.approveBtn]}
          >
            <Ionicons name="checkmark-circle-outline" size={18} color={colors.white} />
            <Text style={styles.approveBtnText}>Onayla</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => handleRejectSupport(item)}
            accessibilityRole="button"
            accessibilityLabel="Destek talebini reddet"
            style={[styles.actionBtn, styles.rejectBtn]}
          >
            <Ionicons name="close-circle-outline" size={18} color={colors.danger} />
            <Text style={styles.rejectBtnText}>Reddet</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const listData =
    activeTab === 'wishes'
      ? pendingWishes
      : activeTab === 'supports'
        ? pendingSupports
        : moderatedWishes;

  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { borderTopColor: colors.warning }]}>
          <Text style={[styles.statNumber, { color: colors.warning }]}>{totalPending}</Text>
          <Text style={styles.statLabel}>Bekleyen</Text>
        </View>
        <View style={[styles.statCard, { borderTopColor: colors.primary }]}>
          <Text style={[styles.statNumber, { color: colors.primary }]}>{openCount}</Text>
          <Text style={styles.statLabel}>Açık Hayal</Text>
        </View>
        <View style={[styles.statCard, { borderTopColor: colors.success }]}>
          <Text style={[styles.statNumber, { color: colors.success }]}>{fulfilledCount}</Text>
          <Text style={styles.statLabel}>Gerçekleşen</Text>
        </View>
      </View>

      <View style={styles.segmentWrap}>
        {[
          { key: 'wishes', label: `Hayaller (${pendingWishes.length})` },
          { key: 'supports', label: `Destekler (${pendingSupports.length})` },
          { key: 'history', label: `Geçmiş (${moderatedWishes.length})` },
        ].map((tab) => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              activeOpacity={0.85}
              onPress={() => setActiveTab(tab.key)}
              style={[styles.segmentBtn, active && styles.segmentBtnActive]}
            >
              <Text
                style={[styles.segmentText, active && styles.segmentTextActive]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {feedback ? (
        <View
          style={[
            styles.toastBanner,
            {
              backgroundColor:
                feedback.type === 'success' ? colors.successBg : colors.dangerBg,
            },
          ]}
        >
          <Ionicons
            name={
              feedback.type === 'success'
                ? 'checkmark-circle-outline'
                : 'close-circle-outline'
            }
            size={18}
            color={feedback.type === 'success' ? colors.success : colors.danger}
          />
          <View style={{ flex: 1 }}>
            <Text
              style={[
                styles.toastTitle,
                { color: feedback.type === 'success' ? colors.success : colors.danger },
              ]}
            >
              {feedback.title}
            </Text>
            <Text style={styles.toastMsg}>{feedback.message}</Text>
          </View>
          <TouchableOpacity onPress={() => setFeedback(null)} hitSlop={8}>
            <Ionicons name="close" size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      ) : null}

      <FlatList
        data={listData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={activeTab === 'supports' ? renderSupportCard : renderWishCard}
        ListEmptyComponent={
          <EmptyState
            icon="checkmark-done-circle-outline"
            title={
              activeTab === 'supports'
                ? 'Bekleyen destek talebi yok'
                : 'Onay bekleyen hayal yok'
            }
            subtitle="Tüm kayıtlar incelendi ve güncel durumda."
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
      paddingVertical: 12,
      paddingHorizontal: 8,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.borderLight,
      borderTopWidth: 3,
      ...SHADOWS.sm,
    },
    statNumber: {
      fontSize: 22,
      fontFamily: FONTS.bold,
    },
    statLabel: {
      fontSize: 12,
      fontFamily: FONTS.semiBold,
      color: colors.textSecondary,
      marginTop: 2,
    },
    segmentWrap: {
      flexDirection: 'row',
      marginHorizontal: SPACING.md,
      marginTop: SPACING.md,
      marginBottom: SPACING.xs,
      backgroundColor: colors.surfaceSoft,
      borderRadius: RADIUS.md,
      padding: 4,
      borderWidth: 1,
      borderColor: colors.borderLight,
    },
    segmentBtn: {
      flex: 1,
      paddingVertical: 9,
      paddingHorizontal: 6,
      borderRadius: RADIUS.sm,
      alignItems: 'center',
      justifyContent: 'center',
    },
    segmentBtnActive: {
      backgroundColor: colors.primary,
      ...SHADOWS.sm,
    },
    segmentText: {
      fontSize: 12.5,
      fontFamily: FONTS.semiBold,
      color: colors.textSecondary,
    },
    segmentTextActive: {
      color: colors.white,
    },
    toastBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginHorizontal: SPACING.md,
      marginTop: SPACING.sm,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: RADIUS.md,
    },
    toastTitle: {
      fontSize: 13,
      fontFamily: FONTS.bold,
    },
    toastMsg: {
      fontSize: 12.5,
      fontFamily: FONTS.regular,
      color: colors.text,
      marginTop: 1,
    },
    listContent: {
      padding: SPACING.md,
      paddingBottom: SPACING.xl,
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
    cardTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    dateText: {
      fontSize: 12,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
    },
    title: {
      fontSize: 17,
      fontFamily: FONTS.bold,
      color: colors.text,
      lineHeight: 23,
      marginBottom: 8,
    },
    metaBlock: {
      gap: 4,
      marginBottom: 10,
      paddingBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderLight,
    },
    metaLine: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    metaText: {
      flex: 1,
      fontSize: 13,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
    },
    desc: {
      fontSize: 14,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 21,
      marginBottom: SPACING.md,
    },
    actionsRow: {
      flexDirection: 'row',
      gap: 10,
    },
    actionBtn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingVertical: 12,
      borderRadius: RADIUS.md,
    },
    approveBtn: {
      backgroundColor: colors.success,
      ...SHADOWS.sm,
    },
    approveBtnText: {
      fontSize: 14,
      fontFamily: FONTS.bold,
      color: colors.white,
    },
    rejectBtn: {
      backgroundColor: colors.dangerBg,
      borderWidth: 1.5,
      borderColor: colors.danger,
    },
    rejectBtnText: {
      fontSize: 14,
      fontFamily: FONTS.bold,
      color: colors.danger,
    },
    restoreBtn: {
      backgroundColor: colors.primaryLight,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    restoreBtnText: {
      fontSize: 13.5,
      fontFamily: FONTS.bold,
      color: colors.primaryDark,
    },
  });
