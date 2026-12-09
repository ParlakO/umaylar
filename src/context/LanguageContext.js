// W9 Bonus: TR/EN dil seçeneği ve AsyncStorage kalıcılığı
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LANGUAGE_STORAGE_KEY = '@umaylar_language';

const TRANSLATIONS = {
  tr: {
    brandSubtitle: 'Çocukların hayallerini güvenli biçimde gönüllülerle buluşturun.',
    selectRole: 'Giriş Rolünü Seçin',
    volunteerLogin: 'Gönüllü Girişi',
    volunteerDesc: 'Onaylı hayalleri incele, maddi veya manevi destek ol.',
    officerLogin: 'Kurum Yetkilisi Girişi',
    officerDesc: 'Kurumun adına hayal ekle, gönüllü desteklerini yönet.',
    adminLogin: 'Admin Girişi',
    adminDesc: 'Yeni hayalleri gizlilik ve güvenlik açısından onayla.',
    optionalName: 'Adınız (İsteğe bağlı)',
    optionalNamePlaceholder: 'Boş bırakırsanız demo hesap adıyla girersiniz',
    enterApp: 'Uygulamaya Gir',
    privacyNote:
      'Not: Çocukların gerçek ad-soyad ve yüz fotoğrafları platformda paylaşılmaz.',
    tabWishes: 'Hayaller',
    tabMap: 'Harita',
    tabSupports: 'Desteklerim',
    tabProfile: 'Profil',
    tabOfficerWishes: 'Kurum Hayalleri',
    tabAddWish: 'Hayal Ekle',
    tabModeration: 'Moderasyon',
    feedHeader: 'Umaylar — Hayaller',
    detailHeader: 'Hayal Detayı',
    mapHeader: 'Şehir Bazlı Hayal Haritası',
    emailLabel: 'E-posta',
    cityLabel: 'Şehir',
    institutionLabel: 'Kurum',
    safetyTitle: 'Umaylar Güvenlik İlkesi',
    safetyBody:
      'Çocukların kişisel verileri ve yüz fotoğrafları paylaşılmaz. Tüm hayaller kurum yetkilisi ve admin onayından geçer.',
    languageTitle: 'Uygulama Dili',
    languageDesc: 'Arayüz dilini Türkçe veya İngilizce olarak değiştirebilirsiniz.',
    logoutBtn: 'Rol Değiştir / Çıkış Yap',
    searchPlaceholder: 'Hayal veya şehir ara...',
    mapSubtitle: 'Onaylı hayallerin şehirlere göre dağılımı (OpenStreetMap + Leaflet)',
    mapCityListTitle: 'Şehir Özetleri',
    wishesCount: 'hayal',
    openCount: 'açık',
    fulfilledCount: 'gerçekleşen',
  },
  en: {
    brandSubtitle: 'Safely connect children’s wishes with caring volunteers.',
    selectRole: 'Choose Your Role',
    volunteerLogin: 'Volunteer Sign In',
    volunteerDesc: 'Browse approved wishes and offer material or moral support.',
    officerLogin: 'Institution Officer Sign In',
    officerDesc: 'Submit wishes for your institution and manage volunteer offers.',
    adminLogin: 'Admin Sign In',
    adminDesc: 'Review and approve new wishes for child privacy and safety.',
    optionalName: 'Your Name (Optional)',
    optionalNamePlaceholder: 'Leave blank to use the demo account name',
    enterApp: 'Enter App',
    privacyNote:
      'Note: Children’s real full names and face photos are never shared on the platform.',
    tabWishes: 'Wishes',
    tabMap: 'Map',
    tabSupports: 'My Supports',
    tabProfile: 'Profile',
    tabOfficerWishes: 'Institution Wishes',
    tabAddWish: 'Add Wish',
    tabModeration: 'Moderation',
    feedHeader: 'Umaylar — Wishes',
    detailHeader: 'Wish Details',
    mapHeader: 'City Wish Map',
    emailLabel: 'Email',
    cityLabel: 'City',
    institutionLabel: 'Institution',
    safetyTitle: 'Umaylar Safety Policy',
    safetyBody:
      'Personal data and face photos of children are never shared. All wishes pass officer and admin approval.',
    languageTitle: 'App Language',
    languageDesc: 'Switch the interface language between Turkish and English.',
    logoutBtn: 'Switch Role / Sign Out',
    searchPlaceholder: 'Search wish or city...',
    mapSubtitle: 'Distribution of approved wishes by city (OpenStreetMap + Leaflet)',
    mapCityListTitle: 'City Summaries',
    wishesCount: 'wishes',
    openCount: 'open',
    fulfilledCount: 'fulfilled',
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('tr');

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(LANGUAGE_STORAGE_KEY)
      .then((saved) => {
        if (mounted && (saved === 'tr' || saved === 'en')) {
          setLanguageState(saved);
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  const setLanguage = async (nextLang) => {
    const valid = nextLang === 'en' ? 'en' : 'tr';
    setLanguageState(valid);
    try {
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, valid);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLanguage = () => setLanguage(language === 'tr' ? 'en' : 'tr');

  const t = (key) => TRANSLATIONS[language]?.[key] || TRANSLATIONS.tr[key] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
