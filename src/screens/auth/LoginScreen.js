// Giriş Ekranı: Kırmızı tema, Koyu/Aydınlık geçiş, TR/EN, rol ve 12 kişi seçici
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { ROLES } from '../../constants/options';
import { DEMO_USERS } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import UmaylarLogo from '../../components/UmaylarLogo';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

const HERO_IMAGE = require('../../../assets/images/helping-hands.jpg');

export default function LoginScreen() {
  const { loginAsRole } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useThemedStyles(createStyles);
  const { width } = useWindowDimensions();
  const isWide = width >= 900;

  const [selectedRole, setSelectedRole] = useState(ROLES.VOLUNTEER);
  const [selectedUserId, setSelectedUserId] = useState('u-volunteer-1');
  const [customName, setCustomName] = useState('');

  const roleUsers = DEMO_USERS.filter((u) => u.role === selectedRole);
  const activeUser = roleUsers.find((u) => u.id === selectedUserId) || roleUsers[0];

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    const first = DEMO_USERS.find((u) => u.role === role);
    if (first) setSelectedUserId(first.id);
  };

  const ROLE_OPTIONS = [
    {
      role: ROLES.VOLUNTEER,
      short: t('roleShortVolunteer'),
      title: t('volunteerLogin'),
      desc: t('volunteerDesc'),
      icon: 'heart-outline',
    },
    {
      role: ROLES.OFFICER,
      short: t('roleShortOfficer'),
      title: t('officerLogin'),
      desc: t('officerDesc'),
      icon: 'home-outline',
    },
    {
      role: ROLES.ADMIN,
      short: t('roleShortAdmin'),
      title: t('adminLogin'),
      desc: t('adminDesc'),
      icon: 'shield-checkmark-outline',
    },
  ];

  const activeRoleMeta =
    ROLE_OPTIONS.find((item) => item.role === selectedRole) || ROLE_OPTIONS[0];

  const handleContinue = () => {
    loginAsRole(selectedRole, customName, activeUser?.id || null);
  };

  const heroBlock = (
    <View style={[styles.heroContainer, isWide && styles.heroContainerWide]}>
      <Image
        source={HERO_IMAGE}
        style={[styles.heroImage, isWide && styles.heroImageWide]}
        resizeMode="cover"
      />
      <View style={styles.heroOverlay}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>{t('heroBadge')}</Text>
        </View>
        <Text style={[styles.heroSlogan, isWide && styles.heroSloganWide]}>
          {t('heroSlogan')}
        </Text>
      </View>
    </View>
  );

  const formBlock = (
    <View style={[styles.formOuter, isWide && styles.formOuterWide]}>
      <View style={styles.formInner}>
        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <UmaylarLogo size={42} />
            <View style={{ flexShrink: 1 }}>
              <Text style={styles.brand}>Umaylar</Text>
              <Text style={styles.brandSub}>{t('brandSubtitle')}</Text>
            </View>
          </View>

          <View style={styles.topActions}>
            <TouchableOpacity
              onPress={toggleTheme}
              accessibilityRole="button"
              accessibilityLabel={isDark ? t('themeLight') : t('themeDark')}
              style={styles.iconPill}
            >
              <Ionicons
                name={isDark ? 'sunny-outline' : 'moon-outline'}
                size={15}
                color={colors.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={toggleLanguage}
              accessibilityRole="button"
              accessibilityLabel="Dil değiştir"
              style={styles.langPill}
            >
              <Ionicons name="globe-outline" size={14} color={colors.primary} />
              <Text style={styles.langPillText}>{language === 'tr' ? 'TR' : 'EN'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{t('selectRole')}</Text>

        <View style={styles.roleSegment}>
          {ROLE_OPTIONS.map((item) => {
            const active = selectedRole === item.role;
            return (
              <TouchableOpacity
                key={item.role}
                activeOpacity={0.85}
                onPress={() => handleSelectRole(item.role)}
                accessibilityRole="radio"
                accessibilityLabel={item.title}
                accessibilityState={{ selected: active }}
                style={[styles.roleTab, active && styles.roleTabActive]}
              >
                <Ionicons
                  name={item.icon}
                  size={18}
                  color={active ? colors.white : colors.primary}
                />
                <Text style={[styles.roleTabText, active && styles.roleTabTextActive]}>
                  {item.short}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.roleDescBox}>
          <Text style={styles.roleDescTitle}>{activeRoleMeta.title}</Text>
          <Text style={styles.roleDescText}>{activeRoleMeta.desc}</Text>
        </View>

        <View style={styles.accountPickerBlock}>
          <Text style={styles.accountPickerLabel}>
            {language === 'tr'
              ? `Kişi Seçin (${roleUsers.length} hesap)`
              : `Choose Account (${roleUsers.length})`}
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.accountChipsRow}
          >
            {roleUsers.map((person) => {
              const isSelected = activeUser?.id === person.id;
              return (
                <TouchableOpacity
                  key={person.id}
                  activeOpacity={0.85}
                  onPress={() => setSelectedUserId(person.id)}
                  style={[styles.accountChip, isSelected && styles.accountChipActive]}
                >
                  <Text
                    style={[styles.accountChipName, isSelected && styles.accountChipNameActive]}
                  >
                    {person.name}
                  </Text>
                  <Text
                    style={[styles.accountChipMeta, isSelected && styles.accountChipMetaActive]}
                  >
                    {person.institution || person.city}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <AppInput
          label={t('optionalName')}
          value={customName}
          onChangeText={setCustomName}
          placeholder={t('optionalNamePlaceholder')}
        />

        <AppButton title={t('enterApp')} onPress={handleContinue} />

        <Text style={styles.privacyNote}>{t('privacyNote')}</Text>
      </View>
    </View>
  );

  if (isWide) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.splitRoot}>
          {heroBlock}
          <ScrollView
            style={styles.splitRightScroll}
            contentContainerStyle={styles.splitRightContent}
            showsVerticalScrollIndicator={false}
          >
            {formBlock}
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.mobileContainer}
        showsVerticalScrollIndicator={false}
      >
        {heroBlock}
        {formBlock}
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
    splitRoot: {
      flex: 1,
      flexDirection: 'row',
      backgroundColor: colors.background,
    },
    splitRightScroll: {
      flex: 1,
    },
    splitRightContent: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: SPACING.xl,
    },
    mobileContainer: {
      paddingBottom: SPACING.xl,
    },
    heroContainer: {
      width: '100%',
      height: 220,
      position: 'relative',
      backgroundColor: '#5B0B13',
    },
    heroContainerWide: {
      flex: 1.05,
      height: '100%',
    },
    heroImage: {
      width: '100%',
      height: '100%',
    },
    heroImageWide: {
      height: '100%',
    },
    heroOverlay: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      top: 0,
      backgroundColor: 'rgba(115, 14, 24, 0.56)',
      justifyContent: 'flex-end',
      padding: SPACING.lg,
    },
    heroBadge: {
      alignSelf: 'flex-start',
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: RADIUS.full,
      marginBottom: SPACING.sm,
    },
    heroBadgeText: {
      fontSize: 11,
      fontFamily: FONTS.bold,
      color: colors.white,
      letterSpacing: 0.8,
    },
    heroSlogan: {
      fontSize: 22,
      fontFamily: FONTS.bold,
      color: colors.white,
      lineHeight: 28,
    },
    heroSloganWide: {
      fontSize: 34,
      lineHeight: 42,
      maxWidth: 460,
    },
    formOuter: {
      padding: SPACING.lg,
    },
    formOuterWide: {
      width: '100%',
      maxWidth: 500,
      padding: 0,
    },
    formInner: {
      width: '100%',
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: SPACING.lg,
      gap: 8,
    },
    brandRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flex: 1,
    },
    brand: {
      fontSize: 22,
      fontFamily: FONTS.bold,
      color: colors.primary,
    },
    brandSub: {
      fontSize: 12,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      marginTop: 1,
    },
    topActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    iconPill: {
      width: 32,
      height: 30,
      borderRadius: RADIUS.full,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    langPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: RADIUS.full,
      backgroundColor: colors.primaryLight,
    },
    langPillText: {
      fontSize: 12,
      fontFamily: FONTS.bold,
      color: colors.primary,
    },
    sectionTitle: {
      fontSize: 14,
      fontFamily: FONTS.semiBold,
      color: colors.text,
      marginBottom: SPACING.sm,
    },
    roleSegment: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: SPACING.sm,
    },
    roleTab: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingVertical: 11,
      paddingHorizontal: 8,
      borderRadius: RADIUS.md,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    roleTabActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
      ...SHADOWS.sm,
    },
    roleTabText: {
      fontSize: 13,
      fontFamily: FONTS.semiBold,
      color: colors.text,
    },
    roleTabTextActive: {
      color: colors.white,
    },
    roleDescBox: {
      backgroundColor: colors.primaryLight,
      borderRadius: RADIUS.md,
      padding: SPACING.sm + 4,
      marginBottom: SPACING.md,
    },
    roleDescTitle: {
      fontSize: 13,
      fontFamily: FONTS.bold,
      color: colors.primaryDark,
      marginBottom: 2,
    },
    roleDescText: {
      fontSize: 12.5,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 18,
    },
    accountPickerBlock: {
      marginBottom: SPACING.md,
    },
    accountPickerLabel: {
      fontSize: 12.5,
      fontFamily: FONTS.semiBold,
      color: colors.textSecondary,
      marginBottom: 6,
    },
    accountChipsRow: {
      gap: 8,
      paddingVertical: 2,
    },
    accountChip: {
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: RADIUS.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    accountChipActive: {
      backgroundColor: colors.primaryLight,
      borderColor: colors.primary,
    },
    accountChipName: {
      fontSize: 12.5,
      fontFamily: FONTS.bold,
      color: colors.text,
    },
    accountChipNameActive: {
      color: colors.primaryDark,
    },
    accountChipMeta: {
      fontSize: 11,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      marginTop: 1,
    },
    accountChipMetaActive: {
      color: colors.primary,
    },
    privacyNote: {
      fontSize: 12,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: SPACING.md,
      lineHeight: 18,
    },
  });
