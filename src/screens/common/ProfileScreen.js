// Ortak profil, Koyu/Aydınlık tema seçimi, TR/EN dil seçimi ve rol değiştirme / çıkış ekranı
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={34} color={colors.primary} />
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Badge
            label={ROLE_LABELS[user?.role] || user?.role}
            style={{ alignSelf: 'center', marginTop: 6 }}
          />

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

        {/* Aydınlık / Koyu Tema Ayarı */}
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

        {/* TR / EN Dil Seçeneği */}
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
          <Text style={styles.infoBoxTitle}>{t('safetyTitle')}</Text>
          <Text style={styles.infoBoxText}>{t('safetyBody')}</Text>
        </View>

        <AppButton title={t('logoutBtn')} variant="outline" onPress={logout} />
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      padding: SPACING.lg,
      paddingBottom: SPACING.xl,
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
      width: 72,
      height: 72,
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
      borderTopColor: colors.border,
      paddingTop: SPACING.md,
      gap: 6,
    },
    infoRow: {
      fontSize: 14,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
    },
    settingCard: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.md,
      borderWidth: 1,
      borderColor: colors.borderLight,
      marginBottom: SPACING.md,
      ...SHADOWS.sm,
    },
    settingTitle: {
      fontSize: 14,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginBottom: 4,
    },
    settingDesc: {
      fontSize: 13,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      marginBottom: SPACING.sm,
    },
    toggleRow: {
      flexDirection: 'row',
      gap: 8,
    },
    toggleBtn: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 6,
      paddingVertical: 10,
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
      fontSize: 13,
      fontFamily: FONTS.bold,
      color: colors.textSecondary,
    },
    toggleBtnTextActive: {
      color: colors.white,
    },
    infoBox: {
      backgroundColor: colors.primaryLight,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
    },
    infoBoxTitle: {
      fontSize: 14,
      fontFamily: FONTS.bold,
      color: colors.primaryDark,
      marginBottom: 4,
    },
    infoBoxText: {
      fontSize: 13,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 19,
    },
  });
