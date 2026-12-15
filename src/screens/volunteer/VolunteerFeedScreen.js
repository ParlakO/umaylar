// Gönüllü Hayal Akışı — kesintisiz filtre çipleri, sonuç sayacı ve temiz arama mizanpajı
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { DREAM_TYPES, SUPPORT_TYPES, WISH_STATUS } from '../../constants/options';
import { useWishes } from '../../context/WishContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { filterWishes } from '../../utils/validators';
import WishCard from '../../components/WishCard';
import EmptyState from '../../components/EmptyState';
import StatusBanner from '../../components/StatusBanner';

export default function VolunteerFeedScreen({ navigation }) {
  const { wishes, dbReady, dbError, reloadData } = useWishes();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const [dreamType, setDreamType] = useState('all');
  const [supportType, setSupportType] = useState('all');
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const hasActiveFilters = dreamType !== 'all' || supportType !== 'all' || query.trim().length > 0;

  const resetFilters = () => {
    setDreamType('all');
    setSupportType('all');
    setQuery('');
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await reloadData();
    setRefreshing(false);
  };

  const visibleWishes = useMemo(() => {
    const publicWishes = wishes.filter(
      (w) =>
        w.status === WISH_STATUS.OPEN ||
        w.status === WISH_STATUS.CLAIMED ||
        w.status === WISH_STATUS.FULFILLED
    );
    return filterWishes(publicWishes, { dreamType, supportType, query });
  }, [wishes, dreamType, supportType, query]);

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={colors.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Hayal veya şehir ara..."
            placeholderTextColor={colors.textSecondary}
            style={styles.searchInput}
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
          contentContainerStyle={styles.filterContent}
        >
          {DREAM_TYPES.map((item) => {
            const active = dreamType === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.8}
                onPress={() => setDreamType(item.key)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}

          {SUPPORT_TYPES.filter((s) => s.key !== 'all').map((item) => {
            const active = supportType === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.8}
                onPress={() => setSupportType(active ? 'all' : item.key)}
                style={[styles.chip, active && styles.chipAccent]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>{visibleWishes.length} hayal listeleniyor</Text>
          {hasActiveFilters ? (
            <TouchableOpacity onPress={resetFilters} hitSlop={6}>
              <Text style={styles.clearText}>Filtreleri Temizle</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {dbError ? (
        <View style={styles.bannerWrap}>
          <StatusBanner
            variant="error"
            title="Veri Yükleme Uyarısı"
            message={dbError}
            onRetry={reloadData}
            style={{ marginBottom: 0 }}
          />
        </View>
      ) : null}

      {!dbReady ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingLabel}>Hayaller yükleniyor...</Text>
        </View>
      ) : (
        <FlatList
          data={visibleWishes}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }
          renderItem={({ item }) => (
            <WishCard
              wish={item}
              onPress={() => navigation.navigate('WishDetail', { wishId: item.id })}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title="Uygun hayal bulunamadı"
              subtitle={
                hasActiveFilters
                  ? 'Seçtiğiniz filtrelere uyan hayal yok. Filtreleri sıfırlayarak tüm hayalleri görebilirsiniz.'
                  : 'Şu an yayında olan bir hayal bulunmuyor.'
              }
              actionLabel={hasActiveFilters ? 'Filtreleri Temizle' : undefined}
              onAction={hasActiveFilters ? resetFilters : undefined}
            />
          }
        />
      )}
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    topSection: {
      paddingTop: SPACING.md,
      paddingBottom: SPACING.xs,
    },
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      marginHorizontal: SPACING.md,
      paddingHorizontal: 14,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.borderLight,
      ...SHADOWS.sm,
    },
    searchInput: {
      flex: 1,
      paddingVertical: 11,
      paddingHorizontal: 8,
      fontSize: 15,
      fontFamily: FONTS.regular,
      color: colors.text,
    },
    filterRow: {
      flexGrow: 0,
      marginTop: SPACING.sm + 2,
    },
    filterContent: {
      paddingHorizontal: SPACING.md,
      paddingVertical: 2,
      alignItems: 'center',
      gap: 8,
    },
    chip: {
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: RADIUS.full,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    chipActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    chipAccent: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
    },
    chipText: {
      fontSize: 13,
      fontFamily: FONTS.semiBold,
      color: colors.textSecondary,
    },
    chipTextActive: {
      color: colors.white,
    },
    summaryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: SPACING.md + 2,
      marginTop: SPACING.sm + 2,
    },
    summaryText: {
      fontSize: 12.5,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
    },
    clearText: {
      fontSize: 12.5,
      fontFamily: FONTS.bold,
      color: colors.primary,
    },
    listContent: {
      paddingHorizontal: SPACING.md,
      paddingTop: SPACING.sm,
      paddingBottom: SPACING.xl + 8,
    },
    bannerWrap: {
      paddingHorizontal: SPACING.md,
      paddingTop: SPACING.sm,
    },
    loadingContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
    },
    loadingLabel: {
      fontSize: 14,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
    },
  });
