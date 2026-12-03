// W2: Uygulama genelinde kullanılan sabitler ve etiket eşleştirmeleri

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
  },
  [WISH_STATUS.OPEN]: {
    label: 'Destek Bekliyor',
    color: '#1F6E6C',
    bg: '#E6F4F3',
  },
  [WISH_STATUS.CLAIMED]: {
    label: 'Gönüllü Üstlendi',
    color: '#1D4ED8',
    bg: '#DBEAFE',
  },
  [WISH_STATUS.FULFILLED]: {
    label: 'Gerçekleşti',
    color: '#15803D',
    bg: '#DCFCE7',
  },
  [WISH_STATUS.REJECTED]: {
    label: 'Reddedildi',
    color: '#DC2626',
    bg: '#FEE2E2',
  },
};
