// Ortak profil, Koyu/Aydınlık tema seçimi, TR/EN dil seçimi ve rol değiştirme / çıkış ekranı
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { ROLE_LABELS } from '../../constants/options';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import Badge from '../../components/Badge';
import AppButton from '../../components/AppButton';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { mode, setThemeMode, colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={32} color={colors.primary} />
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Badge
            label={ROLE_LABELS[user?.role] || user?.role}
            style={{ alignSelf: 'center', marginTop: 6 }}
          />

          <View style={styles.infoList}>
            <View style={styles.infoItem}>
              <Ionicons name="mail-outline" size={16} color={colors.primary} />
              <Text style={styles.infoLabel}>{t('emailLabel')}</Text>
              <Text style={styles.infoValue} numberOfLines={1}>
                {user?.email}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="location-outline" size={16} color={colors.primary} />
              <Text style={styles.infoLabel}>{t('cityLabel')}</Text>
              <Text style={styles.infoValue} numberOfLines={1}>
                {user?.city}
              </Text>
            </View>
            {user?.institution ? (
              <View style={styles.infoItem}>
                <Ionicons name="business-outline" size={16} color={colors.primary} />
                <Text style={styles.infoLabel}>{t('institutionLabel')}</Text>
                <Text style={styles.infoValue} numberOfLines={2}>
                  {user.institution}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <View style={styles.settingCard}>
          <Text style={styles.settingTitle}>{t('themeTitle')}</Text>
          <Text style={styles.settingDesc}>{t('themeDesc')}</Text>
          <View style={styles.toggleRow}>
            {[
              { code: 'light', label: t('themeLight'), icon: 'sunny-outline' },
              { code: 'dark', label: t('themeDark'), icon: 'moon-outline' },
            ].map((item) => {
              const active = mode === item.code;
              return (
                <TouchableOpacity
                  key={item.code}
                  onPress={() => setThemeMode(item.code)}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  accessibilityState={{ selected: active }}
                  style={[styles.toggleBtn, active && styles.toggleBtnActive]}
                >
                  <Ionicons
                    name={item.icon}
                    size={16}
                    color={active ? colors.white : colors.textSecondary}
                  />
                  <Text style={[styles.toggleBtnText, active && styles.toggleBtnTextActive]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.settingCard}>
          <Text style={styles.settingTitle}>{t('languageTitle')}</Text>
          <Text style={styles.settingDesc}>{t('languageDesc')}</Text>
          <View style={styles.toggleRow}>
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
                  style={[styles.toggleBtn, active && styles.toggleBtnActive]}
                >
                  <Text style={[styles.toggleBtnText, active && styles.toggleBtnTextActive]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.infoBox}>
          <View style={styles.infoBoxHeader}>
            <Ionicons name="shield-checkmark-outline" size={17} color={colors.primary} />
            <Text style={styles.infoBoxTitle}>{t('safetyTitle')}</Text>
          </View>
          <Text style={styles.infoBoxText}>{t('safetyBody')}</Text>
        </View>

        <AppButton title={t('logoutBtn')} variant="outline" onPress={logout} />
      </ScrollView>
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      padding: SPACING.md,
      paddingBottom: SPACING.xl + 8,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.lg,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.borderLight,
      marginBottom: SPACING.md,
      ...SHADOWS.sm,
    },
    avatar: {
      width: 68,
      height: 68,
      borderRadius: RADIUS.full,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: SPACING.sm,
    },
    name: {
      fontSize: 20,
      fontFamily: FONTS.bold,
      color: colors.text,
    },
    infoList: {
      width: '100%',
      marginTop: SPACING.md,
      borderTopWidth: 1,
      borderTopColor: colors.borderLight,
      paddingTop: SPACING.md,
      gap: 10,
    },
    infoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    infoLabel: {
      fontSize: 13,
      fontFamily: FONTS.semiBold,
      color: colors.textSecondary,
      width: 64,
    },
    infoValue: {
      flex: 1,
      fontSize: 13.5,
      fontFamily: FONTS.medium,
      color: colors.text,
      textAlign: 'right',
    },
    settingCard: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.md + 2,
      borderWidth: 1,
      borderColor: colors.borderLight,
      marginBottom: SPACING.md,
      ...SHADOWS.sm,
    },
    settingTitle: {
      fontSize: 15,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginBottom: 4,
    },
    settingDesc: {
      fontSize: 13,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      marginBottom: SPACING.sm + 4,
      lineHeight: 18,
    },
    toggleRow: {
      flexDirection: 'row',
      gap: 10,
    },
    toggleBtn: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 6,
      paddingVertical: 11,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
    },
    toggleBtnActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    toggleBtnText: {
      fontSize: 13.5,
      fontFamily: FONTS.bold,
      color: colors.textSecondary,
    },
    toggleBtnTextActive: {
      color: colors.white,
    },
    infoBox: {
      backgroundColor: colors.primaryLight,
      borderRadius: RADIUS.lg,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      borderWidth: 1,
      borderColor: colors.border,
    },
    infoBoxHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginBottom: 4,
    },
    infoBoxTitle: {
      fontSize: 14,
      fontFamily: FONTS.bold,
      color: colors.primaryDark,
    },
    infoBoxText: {
      fontSize: 13,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 19,
    },
  });
