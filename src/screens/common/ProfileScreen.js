// Ortak profil, TR/EN dil seçimi ve rol değiştirme / çıkış ekranı (W3, W4, W9 Bonus)
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { ROLE_LABELS } from '../../constants/options';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import Badge from '../../components/Badge';
import AppButton from '../../components/AppButton';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={34} color={COLORS.primary} />
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Badge label={ROLE_LABELS[user?.role] || user?.role} style={{ alignSelf: 'center', marginTop: 6 }} />

          <View style={styles.infoList}>
            <Text style={styles.infoRow}>
              {t('emailLabel')}: {user?.email}
            </Text>
            <Text style={styles.infoRow}>
              {t('cityLabel')}: {user?.city}
            </Text>
            {user?.institution ? (
              <Text style={styles.infoRow}>
                {t('institutionLabel')}: {user.institution}
              </Text>
            ) : null}
          </View>
        </View>

        {/* W9 Bonus: TR / EN Dil Seçeneği */}
        <View style={styles.langCard}>
          <Text style={styles.langTitle}>{t('languageTitle')}</Text>
          <Text style={styles.langDesc}>{t('languageDesc')}</Text>
          <View style={styles.langRow}>
            {[
              { code: 'tr', label: 'Türkçe (TR)' },
              { code: 'en', label: 'English (EN)' },
            ].map((item) => {
              const active = language === item.code;
              return (
                <TouchableOpacity
                  key={item.code}
                  onPress={() => setLanguage(item.code)}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  accessibilityState={{ selected: active }}
                  style={[styles.langBtn, active && styles.langBtnActive]}
                >
                  <Text style={[styles.langBtnText, active && styles.langBtnTextActive]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoBoxTitle}>{t('safetyTitle')}</Text>
          <Text style={styles.infoBoxText}>{t('safetyBody')}</Text>
        </View>

        <AppButton title={t('logoutBtn')} variant="outline" onPress={logout} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  name: {
    fontSize: 20,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  infoList: {
    width: '100%',
    marginTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
    gap: 6,
  },
  infoRow: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  langCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  langTitle: {
    fontSize: 14,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 4,
  },
  langDesc: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  langRow: {
    flexDirection: 'row',
    gap: 8,
  },
  langBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  langBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  langBtnText: {
    fontSize: 13,
    fontFamily: FONTS.bold,
    color: COLORS.textSecondary,
  },
  langBtnTextActive: {
    color: COLORS.white,
  },
  infoBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  infoBoxTitle: {
    fontSize: 14,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
    marginBottom: 4,
  },
  infoBoxText: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.text,
    lineHeight: 19,
  },
});
