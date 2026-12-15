// W2: Uygulama genelinde kullanılan sabitler ve kırmızı tema uyumlu etiket eşleştirmeleri

export const ROLES = {
  VOLUNTEER: 'volunteer',
  OFFICER: 'officer',
  ADMIN: 'admin',
};

export const ROLE_LABELS = {
  [ROLES.VOLUNTEER]: 'Gönüllü',
  [ROLES.OFFICER]: 'Kurum Yetkilisi',
  [ROLES.ADMIN]: 'Admin',
};

export const DREAM_TYPES = [
  { key: 'all', label: 'Tümü' },
  { key: 'item', label: 'Eşya Hayali' },
  { key: 'experience', label: 'Deneyim Hayali' },
];

export const SUPPORT_TYPES = [
  { key: 'all', label: 'Tümü' },
  { key: 'material', label: 'Maddi Destek' },
  { key: 'moral', label: 'Manevi Destek' },
];

export const WISH_STATUS = {
  PENDING_APPROVAL: 'pending_approval',
  OPEN: 'open',
  CLAIMED: 'claimed',
  FULFILLED: 'fulfilled',
  REJECTED: 'rejected',
};

export const STATUS_META = {
  [WISH_STATUS.PENDING_APPROVAL]: {
    label: 'Admin Onayı Bekliyor',
    color: '#B45309',
    bg: '#FEF3C7',
    darkColor: '#FBBF24',
    darkBg: '#3A280A',
  },
  [WISH_STATUS.OPEN]: {
    label: 'Destek Bekliyor',
    color: '#C81E2B',
    bg: '#FDECEE',
    darkColor: '#FB7185',
    darkBg: '#3B151D',
  },
  [WISH_STATUS.CLAIMED]: {
    label: 'Gönüllü Üstlendi',
    color: '#9F1239',
    bg: '#FFE4E6',
    darkColor: '#FDA4AF',
    darkBg: '#451A24',
  },
  [WISH_STATUS.FULFILLED]: {
    label: 'Gerçekleşti',
    color: '#15803D',
    bg: '#DCFCE7',
    darkColor: '#4ADE80',
    darkBg: '#123120',
  },
  [WISH_STATUS.REJECTED]: {
    label: 'Reddedildi',
    color: '#DC2626',
    bg: '#FEE2E2',
    darkColor: '#F87171',
    darkBg: '#451218',
  },
};

export function getStatusMeta(status, isDark = false) {
  const meta = STATUS_META[status] || STATUS_META[WISH_STATUS.OPEN];
  return {
    label: meta.label,
    color: isDark ? meta.darkColor : meta.color,
    bg: isDark ? meta.darkBg : meta.bg,
  };
}
