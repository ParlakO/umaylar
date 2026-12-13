# Umaylar — Sunum Planı (7–10 Dakika)

Bu dosya final sunumu için slayt akışını ve canlı demo sırasını özetler.

---

## Slayt Akışı

1. **Kapak (30 sn)**
   - Proje Adı: **Umaylar** — Çocukların Hayallerini Gönüllülerle Buluşturan Mobil Uygulama
   - Teknoloji: React Native + Expo (JavaScript)

2. **Problem ve Motivasyon (1 dk)**
   - Çocuk evlerindeki çocukların eşya ve deneyim hayalleri ile gönüllüleri güvenli biçimde buluşturan sade bir platform ihtiyacı.
   - **Gizlilik İlkesi:** Gerçek isim ve yüz fotoğrafı yok; kurum yetkilisi + admin çift kontrolü.

3. **3 Rol ve Mimari (1.5 dk)**
   - Gönüllü, Kurum Yetkilisi, Admin akış şeması.
   - Klasör yapısı: `screens/`, `components/`, `context/`, `database/`, `services/`, `utils/`.

4. **Ders Konularıyla Entegrasyon (1.5 dk)**
   - W2–W6: Filtreleme, doğrulama, Context API, React Navigation, `FlatList`.
   - W7: `expo-sqlite` (`users`, `wishes`, `supports`) + `AsyncStorage` oturum kalıcılığı.
   - W8: TurkiyeAPI & Open-Meteo Geocoding + `ActivityIndicator` + çevrimdışı/hata yönetimi.
   - W9 + Bonus: `expo-camera`, `expo-notifications`, WebView + Leaflet harita, TR/EN dil geçişi.

5. **Canlı Demo (3.5–4 dk)**
   - **Adım 1 (Giriş & TR/EN):** `LoginScreen` üzerinden dil değişimini göster, **Kurum Yetkilisi** olarak gir.
   - **Adım 2 (Hayal Ekleme + API + Kamera):** `AddWishScreen`'de canlı şehir önerilerini, eksik alan girince kırmızı satır içi doğrulama uyarılarını ve kamera modalını göster; yeni hayal ekle.
   - **Adım 3 (Admin Moderasyonu):** Profil → Çıkış → **Admin** olarak gir; yeni eklenen hayali onayla ve özet sayaçların güncellendiğini göster.
   - **Adım 4 (Gönüllü Akışı + Harita):** **Gönüllü** olarak gir; arama/kategori filtrelerini dene, **Harita** sekmesinde Leaflet pinlerine tıkla, bir hayalin detayında canlı konum özetini inceleyip destek teklifi gönder.
   - **Adım 5 (Yetkili Onayı + Bildirim):** Yetkili hesabıyla desteği onayla ve hayali "Gerçekleşti" yap (yerel bildirim + teşekkür notu).

6. **Testler, Git Geçmişi ve Kapanış (1 dk)**
   - `npm test` (10/10 birim testi başarılı).
   - 6 faz boyunca düzenli branch & commit geçmişi (`feat/setup-navigation` → `chore/polish-and-docs`).
   - Teşekkür & Soru-Cevap.
