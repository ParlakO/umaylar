// W3 (Components & Props) & W6 (TouchableOpacity, View, Text) - Hayal kartı
import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { STATUS_META } from '../constants/options';
import Badge from './Badge';

export default function WishCard({ wish, onPress }) {
  const statusInfo = STATUS_META[wish.status] || STATUS_META.open;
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
          <Ionicons name="location-outline" size={13} color={COLORS.textSecondary} /> {wish.city}
        </Text>
      </View>

      <Text style={styles.title}>{wish.title}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {wish.description}
      </Text>

      <View style={styles.metaRow}>
        <Badge label={dreamLabel} color={COLORS.accent} bg={COLORS.accentLight} />
        <Badge label={supportLabel} color={COLORS.primary} bg={COLORS.primaryLight} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.childText}>{wish.childAlias}</Text>
        <Text style={styles.institutionText}>{wish.institution}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  photo: {
    width: '100%',
    height: 140,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.border,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  cityText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: SPACING.sm,
    flexWrap: 'wrap',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
  },
  childText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  institutionText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
});
