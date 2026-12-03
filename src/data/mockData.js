// Faz 2 için örnek başlangıç verileri (Faz 3'te expo-sqlite seed verisi olarak taşınacak)
import { ROLES, WISH_STATUS } from '../constants/options';

export const DEMO_USERS = [
  {
    id: 'u-volunteer-1',
    name: 'Selin Kaya',
    email: 'gonullu@umaylar.org',
    role: ROLES.VOLUNTEER,
    city: 'İstanbul',
  },
  {
    id: 'u-officer-1',
    name: 'Mert Demir',
    email: 'yetkili@umaylar.org',
    role: ROLES.OFFICER,
    institution: 'Anadolu Çocuk Evi',
    city: 'Ankara',
  },
  {
    id: 'u-admin-1',
    name: 'Zeynep Aydın',
    email: 'admin@umaylar.org',
    role: ROLES.ADMIN,
    city: 'İstanbul',
  },
];

export const INITIAL_WISHES = [
  {
    id: 'w-1',
    title: 'Kırmızı Bir Bisiklet Sürmek',
    description:
      'Bahçede arkadaşlarıyla birlikte sürebileceği 20 jant kırmızı bir bisiklet ve kask istiyor.',
    childAlias: 'E. (9 yaş)',
    childAge: 9,
    dreamType: 'item',
    supportType: 'material',
    city: 'Ankara',
    institution: 'Anadolu Çocuk Evi',
    officerId: 'u-officer-1',
    status: WISH_STATUS.OPEN,
    createdAt: '2026-12-01',
    thankYouNote: '',
  },
  {
    id: 'w-2',
    title: 'Gerçek Bir İtfaiye Aracını Yakından Görmek',
    description:
      'İtfaiyeci olmak istiyor. Bir itfaiye istasyonunu ziyaret edip araçları yakından tanımak ve itfaiyecilerle sohbet etmek en büyük hayali.',
    childAlias: 'K. (7 yaş)',
    childAge: 7,
    dreamType: 'experience',
    supportType: 'moral',
    city: 'İstanbul',
    institution: 'Marmara Sevgi Evi',
    officerId: 'u-officer-1',
    status: WISH_STATUS.OPEN,
    createdAt: '2026-12-02',
    thankYouNote: '',
  },
  {
    id: 'w-3',
    title: 'Sulu Boya ve Çizim Defteri Seti',
    description:
      'Resim yapmayı çok seviyor. Kaliteli bir sulu boya takımı, fırçalar ve kalın sayfalı resim defteri hayal ediyor.',
    childAlias: 'D. (11 yaş)',
    childAge: 11,
    dreamType: 'item',
    supportType: 'material',
    city: 'İzmir',
    institution: 'Ege Çocuk Evi',
    officerId: 'u-officer-1',
    status: WISH_STATUS.CLAIMED,
    createdAt: '2026-11-29',
    thankYouNote: '',
  },
  {
    id: 'w-4',
    title: 'Gitar Çalmayı Öğrenmek İçin İlk Ders',
    description:
      'Müziğe çok ilgili. Hafta sonu kurumumuzda temel akorları gösterebilecek gönüllü bir müzik öğretmeni veya öğrenci arıyoruz.',
    childAlias: 'M. (13 yaş)',
    childAge: 13,
    dreamType: 'experience',
    supportType: 'moral',
    city: 'Ankara',
    institution: 'Anadolu Çocuk Evi',
    officerId: 'u-officer-1',
    status: WISH_STATUS.PENDING_APPROVAL,
    createdAt: '2026-12-03',
    thankYouNote: '',
  },
  {
    id: 'w-5',
    title: 'Uzay ve Gezegenler Ansiklopedisi',
    description:
      'Gezegenleri ve yıldızları araştırmayı çok seviyor. Resimli bir uzay kitabı ile kendi teleskop maketini yapmak istiyordu.',
    childAlias: 'Y. (10 yaş)',
    childAge: 10,
    dreamType: 'item',
    supportType: 'material',
    city: 'Bursa',
    institution: 'Uludağ Çocuk Evi',
    officerId: 'u-officer-1',
    status: WISH_STATUS.FULFILLED,
    createdAt: '2026-11-20',
    thankYouNote: 'Kitap eline ulaştığı anda gözlerindeki mutluluk her şeye değerdi, çok teşekkürler!',
  },
];

export const INITIAL_SUPPORTS = [
  {
    id: 's-1',
    wishId: 'w-3',
    volunteerId: 'u-volunteer-1',
    volunteerName: 'Selin Kaya',
    message: 'Sulu boya setini ve defterleri bu hafta sonu kuruma ulaştırabilirim.',
    contactNote: 'selin@ornek.com',
    status: 'approved',
    createdAt: '2026-12-01',
  },
];
