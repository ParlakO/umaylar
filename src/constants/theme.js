// Kırmızı renk paleti (Aydınlık & Koyu Tema), Outfit yazı tipi, tipografi ölçeği ve gölge sabitleri
import { Platform } from 'react-native';

export const LIGHT_COLORS = {
  primary: '#C81E2B',
  primaryDark: '#99131F',
  primaryLight: '#FDECEE',
  accent: '#E11D48',
  accentLight: '#FFE4E8',
  background: '#FFF8F8',
  surface: '#FFFFFF',
  surfaceSoft: '#FBEFEF',
  text: '#1F1215',
  textSecondary: '#6B4C52',
  muted: '#9C7E84',
  border: '#F0D3D7',
  borderLight: '#F8E6E9',
  white: '#FFFFFF',

  success: '#15803D',
  successBg: '#DCFCE7',
  warning: '#B45309',
  warningBg: '#FEF3C7',
  info: '#B91C1C',
  infoBg: '#FEE2E2',
  danger: '#DC2626',
  dangerBg: '#FEE2E2',
};

export const DARK_COLORS = {
  primary: '#F43F5E',
  primaryDark: '#FB7185',
  primaryLight: '#3B151D',
  accent: '#FB7185',
  accentLight: '#451A24',
  background: '#140B0D',
  surface: '#201215',
  surfaceSoft: '#2B181C',
  text: '#FDF2F4',
  textSecondary: '#C8A8AF',
  muted: '#8F6F76',
  border: '#44242B',
  borderLight: '#311A1F',
  white: '#FFFFFF',

  success: '#4ADE80',
  successBg: '#123120',
  warning: '#FBBF24',
  warningBg: '#3A280A',
  info: '#FDA4AF',
  infoBg: '#421620',
  danger: '#F87171',
  dangerBg: '#451218',
};

// Geriye dönük uyumluluk için varsayılan (Aydınlık) renkler
export const COLORS = LIGHT_COLORS;

export const FONTS = {
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semiBold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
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
    web: { boxShadow: '0px 2px 8px rgba(153, 19, 31, 0.08)' },
    default: {
      shadowColor: '#450A0A',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 6,
      elevation: 2,
    },
  }),
  md: Platform.select({
    web: { boxShadow: '0px 6px 20px rgba(153, 19, 31, 0.12)' },
    default: {
      shadowColor: '#450A0A',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 12,
      elevation: 4,
    },
  }),
  lg: Platform.select({
    web: { boxShadow: '0px 12px 32px rgba(153, 19, 31, 0.16)' },
    default: {
      shadowColor: '#450A0A',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.16,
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
