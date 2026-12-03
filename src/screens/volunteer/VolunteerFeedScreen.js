// W3 (State, List & Conditional Rendering) & W6 (FlatList, TextInput, TouchableOpacity)
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { DREAM_TYPES, SUPPORT_TYPES, WISH_STATUS } from '../../constants/options';
import { useWishes } from '../../context/WishContext';
import { filterWishes } from '../../utils/validators';
import WishCard from '../../components/WishCard';
import EmptyState from '../../components/EmptyState';

export default function VolunteerFeedScreen({ navigation }) {
  const { wishes } = useWishes();
  const [dreamType, setDreamType] = useState('all');
  const [supportType, setSupportType] = useState('all');
  const [query, setQuery] = useState('');

  // Gönüllüler yalnızca admin onayından geçmiş hayalleri görür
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
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color={COLORS.textSecondary} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Hayal veya şehir ara..."
          placeholderTextColor={COLORS.textSecondary}
          style={styles.searchInput}
        />
        {query ? (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={COLORS.textSecondary} />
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

      <FlatList
        data={visibleWishes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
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
            subtitle="Farklı bir kategori veya arama kelimesi deneyebilirsiniz."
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    paddingHorizontal: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    fontSize: 15,
    color: COLORS.text,
  },
  filterRow: {
    maxHeight: 50,
    marginTop: SPACING.sm,
  },
  filterContent: {
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipAccent: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
});
