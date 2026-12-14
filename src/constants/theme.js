// W4 & UI Redesign: Tutarlı renk paleti, tipografi ölçeği, font aileleri ve gölge sabitleri
import { Platform } from 'react-native';

export const COLORS = {
  primary: '#1F6E6C',
  primaryDark: '#144E4C',
  primaryLight: '#E6F4F3',
  accent: '#E07A5F',
  accentLight: '#FDEEE9',
  background: '#FAF8F5',
  surface: '#FFFFFF',
  surfaceSoft: '#F4F1EC',
  text: '#1E293B',
  textSecondary: '#64748B',
  muted: '#94A3B8',
  border: '#E2E8F0',
  borderLight: '#EEF2F6',
  white: '#FFFFFF',

  success: '#15803D',
  successBg: '#DCFCE7',
  warning: '#B45309',
  warningBg: '#FEF3C7',
  info: '#1D4ED8',
  infoBg: '#DBEAFE',
  danger: '#DC2626',
  dangerBg: '#FEE2E2',
};

export const FONTS = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
};

export const TYPOGRAPHY = {
  h1: { fontFamily: FONTS.bold, fontSize: 30, lineHeight: 38 },
  h2: { fontFamily: FONTS.bold, fontSize: 22, lineHeight: 30 },
  h3: { fontFamily: FONTS.semiBold, fontSize: 17, lineHeight: 24 },
  body: { fontFamily: FONTS.regular, fontSize: 15, lineHeight: 22 },
  bodyMedium: { fontFamily: FONTS.medium, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: FONTS.medium, fontSize: 12, lineHeight: 16 },
  button: { fontFamily: FONTS.semiBold, fontSize: 15, lineHeight: 20 },
};

export const SHADOWS = {
  sm: Platform.select({
    web: { boxShadow: '0px 2px 8px rgba(15, 23, 42, 0.05)' },
    default: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 6,
      elevation: 2,
    },
  }),
  md: Platform.select({
    web: { boxShadow: '0px 6px 20px rgba(15, 23, 42, 0.08)' },
    default: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.09,
      shadowRadius: 12,
      elevation: 4,
    },
  }),
  lg: Platform.select({
    web: { boxShadow: '0px 12px 32px rgba(15, 23, 42, 0.12)' },
    default: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 18,
      elevation: 6,
    },
  }),
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  full: 999,
};
