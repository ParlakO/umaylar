# Umaylar — Final Proje Raporu

**Ders:** Mobile Application Development  
**Platform:** React Native + Expo (SDK 52, JavaScript)  
**GitHub Deposu:** `https://github.com/ParlakO/umaylar`  
**Canlı Uygulama (Live Demo):** `https://parlako.github.io/umaylar/`  
**Git İstatistikleri:** 26+ commit, 6 özellik/dokümantasyon dalı (`feat/*`, `chore/*`)  
**Tarih:** Aralık 2026  

---

## 1. Proje Özeti ve Motivasyon

**Umaylar**, kimsesiz çocuklar yurdu ve çocuk evlerinde yaşayan çocukların eşya (bisiklet, boya seti, kitap vb.) veya deneyim (tiyatro, itfaiye ziyareti, maça gitmek vb.) hayallerini, onlara destek olmak isteyen gönüllülerle güvenli ve şeffaf bir şekilde buluşturan bir mobil uygulamadır.

Uygulama adını Türk mitolojisinde çocukları koruyan *Umay*'dan alır. Çocuk hakları ve gizlilik öncelikli tasarlanmıştır:
- Çocukların gerçek ad-soyad bilgileri ve yüz fotoğrafları platformda kesinlikle paylaşılmaz.
- Hayaller yalnızca **Kurum Yetkilisi** tarafından takma ad/baş harf ve yaş bilgisiyle oluşturulur.
- Her hayal **Admin** onayından geçtikten sonra **Gönüllülere** açılır.

---

## 2. Kullanıcı Rolleri ve İş Akışı

```text
[Kurum Yetkilisi] --(Hayal Ekle + Opsiyonel Eşya Fotoğrafı)--> [Admin Onayı]
                                                                    |
                                               (Onaylandı)          v
[Gönüllü] <--(Listele / Filtrele / Haritada Gör)-- [Yayındaki Hayaller]
    |
    +--(Destek Teklifi Gönder)--> [Kurum Yetkilisi Onayı] --> (Yerel Bildirim)
                                         |
                                         +--(Gerçekleşti + Teşekkür Notu/Fotoğrafı)--> (Yerel Bildirim)
```

1. **Gönüllü:** Onaylı hayalleri `FlatList` üzerinden inceler; eşya/deneyim, maddi/manevi destek ve arama filtresi uygular; **Harita** sekmesinde hayallerin şehirlere göre dağılımını görür; detay sayfasında canlı konum özetini inceler ve destek teklifi bırakır.
2. **Kurum Yetkilisi:** Kurumu adına yeni hayal ekler (canlı şehir önerileri + kamera ile opsiyonel eşya/çizim fotoğrafı), gelen gönüllü desteklerini onaylar ve hayal gerçekleştiğinde teşekkür notu/fotoğrafıyla süreci kapatır.
3. **Admin:** Onay bekleyen hayalleri gizlilik ve uygunluk açısından inceler, onaylar veya reddeder; üst panelde bekleyen/açık/gerçekleşen özet istatistiklerini takip eder.

---

## 3. Mimari ve Ders Konularıyla Eşleşme

| Ders Haftası | Konu | Projede Karşılığı |
| :--- | :--- | :--- |
| **W2** | JS & ES6 | `src/utils/validators.js` (filtreleme, alan bazlı form doğrulama), `src/constants/options.js` |
| **W3** | React & Hooks | `AuthContext`, `WishContext`, `LanguageContext`, `useState`, `useEffect`, `useMemo`, `useCallback` |
| **W4** | React Native & Expo | Expo SDK 52 kurulumu, Flexbox düzenleri, `StyleSheet`, `SafeAreaView`, `React Navigation` (Stack + Bottom Tabs) |
| **W6** | Temel Bileşenler | `FlatList`, `ScrollView`, `TextInput`, `TouchableOpacity`, `Image`, `Modal`, `RefreshControl` |
| **W7** | Veritabanı & Depolama | `expo-sqlite` ile ilişkisel `users`, `wishes`, `supports` tabloları (`db.js`), web uyumlu `db.web.js` ve `AsyncStorage` ile kalıcı oturum |
| **W8** | Ağ & API | `src/services/locationApi.js` (TurkiyeAPI + Open-Meteo Geocoding), `ActivityIndicator`, zaman aşımı, çevrimdışı/hata banner'ı (`StatusBanner`) ve satır içi doğrulama |
| **W9 + Bonus** | Cihaz Özellikleri | `expo-camera` (`CameraCaptureModal`), `expo-notifications` (`notificationService.js`), `WebView` + Leaflet harita (`WishMapScreen`), TR/EN dil geçişi ve erişilebilirlik etiketleri |

---

## 4. Yerel Veritabanı Şeması (`expo-sqlite`)

- **`users`**: `id`, `name`, `email`, `role`, `institution`, `city`
- **`wishes`**: `id`, `title`, `description`, `child_alias`, `child_age`, `dream_type`, `support_type`, `city`, `institution`, `officer_id`, `status`, `created_at`, `thank_you_note`, `photo_uri`
- **`supports`**: `id`, `wish_id` (FK → `wishes.id`), `volunteer_id`, `volunteer_name`, `message`, `contact_note`, `status`, `created_at`

Tarayıcı önizlemesi için platforma özel `src/database/db.web.js` dosyası eklenerek `AsyncStorage` tabanlı kesintisiz çalışma sağlanmıştır.

---

## 5. Açık API ve Hata Yönetimi

- **TurkiyeAPI (`api.turkiyeapi.dev/v1/provinces`)**: Kurum yetkilisinin hayal eklerken 81 il arasından hızlı seçim yapabilmesi için canlı il listesini çeker.
- **Open-Meteo Geocoding (`geocoding-api.open-meteo.com`)**: Hayal detay ekranında ilgili şehrin koordinat, bölge ve nüfus özetini gösterir.
- **Dayanıklılık:** 8 saniye `AbortController` zaman aşımı, ağ/çevrimdışı hata ayrımı (`NETWORK_ERROR`, `TIMEOUT`, `HTTP_ERROR`), **"Tekrar Dene"** butonu içeren `StatusBanner` ve çevrimdışıyken manuel şehir girişi desteği uygulanmıştır.

---

## 6. Test ve Doğrulama

`npm test` komutu ile Node.js yerleşik test runner (`node:test`) üzerinde 10 birim testi çalıştırılmış ve tamamı başarıyla geçmiştir:
- `tests/validators.test.js` (5 test): Hayal formu doğrulama, yaş sınır/tam sayı kontrolleri, destek teklifi doğrulama ve çoklu filtreleme.
- `tests/locationApi.test.js` (5 test): İl listesi parse/sıralama, boş sorgu kontrolü, Open-Meteo eşleme, çevrimdışı ağ hatası ve HTTP 503 hata yönetimi.
- Tüm 29 `.js` dosyası `babel-preset-expo` ile sözdizimi doğrulamasından geçmiştir.

---

## 7. Kurulum, Çalıştırma ve Teknik Zorluklar

### Kurulum ve Çalıştırma
```bash
git clone https://github.com/ParlakO/umaylar.git
cd umaylar
npm install
npm test            # 10 birim testini çalıştırır
npx expo start      # Mobil (Expo Go QR kodu)
npx expo start --web # Tarayıcı önizlemesi
```

### Karşılaşılan Teknik Zorluklar ve Çözümleri
- **`expo-sqlite` Web Uyumluluğu:** `expo-sqlite` tarayıcıda WASM/Worker gerektirdiğinden platforma özel `src/database/db.web.js` (`AsyncStorage` tabanlı) geliştirilerek hem mobilde gerçek SQLite hem webde kesintisiz çalışma sağlandı.
- **Açık API Yönlendirme ve Çevrimdışı Durum:** TurkiyeAPI'nin `308` yönlendirmesi doğrudan `api.turkiyeapi.dev` adresine çekildi; 8 sn `AbortController` zaman aşımı ve `StatusBanner` ile çevrimdışı modda manuel şehir girişi desteklendi.
- **GitHub Pages Alt Dizin Yayını:** `app.json` içine `experiments.baseUrl: "/umaylar"` eklendi ve GitHub Actions workflow'una `.nojekyll` + `404.html` adımı konarak ücretsiz, otomatik CI/CD yayını sağlandı.

---

## 8. Ekran Görüntüleri (PDF Teslimi İçin)

*Aşağıdaki 9 ekranın görüntüleri canlı uygulama (`https://parlako.github.io/umaylar/`) veya Expo Go üzerinden alınarak PDF çıktısına eklenmiştir:*
1. Giriş Ekranı (Rol Seçimi & TR/EN)
2. Gönüllü — Hayal Akışı & Filtreler
3. Gönüllü — Hayal Detayı & Canlı Konum Özeti
4. Gönüllü — Şehir Bazlı Leaflet Haritası
5. Gönüllü — Desteklerim
6. Kurum Yetkilisi — Kurum Hayalleri & Destek Onayı
7. Kurum Yetkilisi — Yeni Hayal Ekle (Canlı Şehir API & Kamera)
8. Admin — Moderasyon & Özet İstatistikler
9. Ortak — Profil & Dil Seçimi

---

## 9. Sonuç ve Gelecek Geliştirmeler

Umaylar, 6 aşamalı (Faz 0–Faz 6) artımlı geliştirme ve düzenli Git dal/commit disipliniyle tamamlanmıştır. Gelecek sürümlerde Firebase/Supabase tabanlı gerçek zamanlı çok kullanıcılı senkronizasyon, kurum doğrulama belge yükleme ve push bildirim sunucusu entegrasyonu eklenebilir.
