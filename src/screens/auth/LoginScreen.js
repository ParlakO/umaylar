// UI Redesign: Hero fotoğrafı, Umaylar logosu, kompakt rol seçici ve geniş ekranda (900px+) split düzen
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
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { ROLES } from '../../constants/options';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import UmaylarLogo from '../../components/UmaylarLogo';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

const HERO_IMAGE = require('../../../assets/images/helping-hands.jpg');

export default function LoginScreen() {
  const { loginAsRole } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { width } = useWindowDimensions();
  const isWide = width >= 900;

  const [selectedRole, setSelectedRole] = useState(ROLES.VOLUNTEER);
  const [customName, setCustomName] = useState('');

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
    loginAsRole(selectedRole, customName);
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
            <View>
              <Text style={styles.brand}>Umaylar</Text>
              <Text style={styles.brandSub}>{t('brandSubtitle')}</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={toggleLanguage}
            accessibilityRole="button"
            accessibilityLabel="Dil değiştir"
            style={styles.langPill}
          >
            <Ionicons name="globe-outline" size={14} color={COLORS.primary} />
            <Text style={styles.langPillText}>{language === 'tr' ? 'TR / EN' : 'EN / TR'}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>{t('selectRole')}</Text>

        <View style={styles.roleSegment}>
          {ROLE_OPTIONS.map((item) => {
            const active = selectedRole === item.role;
            return (
              <TouchableOpacity
                key={item.role}
                activeOpacity={0.85}
                onPress={() => setSelectedRole(item.role)}
                accessibilityRole="radio"
                accessibilityLabel={item.title}
                accessibilityState={{ selected: active }}
                style={[styles.roleTab, active && styles.roleTabActive]}
              >
                <Ionicons
                  name={item.icon}
                  size={18}
                  color={active ? COLORS.white : COLORS.primary}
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

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  splitRoot: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.background,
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
    backgroundColor: COLORS.primaryDark,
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
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20, 78, 76, 0.62)',
    justifyContent: 'flex-end',
    padding: SPACING.lg,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    marginBottom: SPACING.sm,
  },
  heroBadgeText: {
    fontSize: 11,
    fontFamily: FONTS.bold,
    color: '#FDE68A',
    letterSpacing: 0.6,
  },
  heroSlogan: {
    fontSize: 22,
    fontFamily: FONTS.bold,
    color: COLORS.white,
    lineHeight: 29,
  },
  heroSloganWide: {
    fontSize: 34,
    lineHeight: 44,
    maxWidth: 460,
  },
  formOuter: {
    width: '100%',
    padding: SPACING.lg,
    alignItems: 'center',
  },
  formOuterWide: {
    padding: 0,
  },
  formInner: {
    width: '100%',
    maxWidth: 440,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: SPACING.lg,
  },
  brandRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brand: {
    fontSize: 24,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  brandSub: {
    fontSize: 12.5,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    lineHeight: 17,
    marginTop: 2,
  },
  langPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLight,
  },
  langPillText: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    color: COLORS.text,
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
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  roleTabActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    ...SHADOWS.sm,
  },
  roleTabText: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.text,
  },
  roleTabTextActive: {
    color: COLORS.white,
  },
  roleDescBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.md,
    padding: SPACING.sm + 4,
    marginBottom: SPACING.md,
  },
  roleDescTitle: {
    fontSize: 13,
    fontFamily: FONTS.bold,
    color: COLORS.primaryDark,
    marginBottom: 2,
  },
  roleDescText: {
    fontSize: 12.5,
    fontFamily: FONTS.regular,
    color: COLORS.text,
    lineHeight: 18,
  },
  privacyNote: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.md,
    lineHeight: 18,
  },
});
