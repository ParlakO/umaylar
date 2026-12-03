# Umaylar — Faz Bazlı Geliştirme ve Günlük Commit Planı

Bu belge, **Umaylar** projesinin tek seferde değil, **sürece yayılmış günlük commit'ler**, **feature branch'ler** ve **ders müfredatı (W2–W9) eşleştirmesi** ile nasıl geliştirileceğini tanımlar.

---

## Git & Commit Kuralları

- Her faz kendi branch'inde geliştirilir ve faz tamamlandığında `main` dalına merge edilir.
- Commit mesajları yapılan işi ve ilgili ders haftasını açıkça belirtir:
  - Örnek: `feat(db): create SQLite tables for users, wishes and supports [W7]`
  - Örnek: `feat(ui): add category filter chips to volunteer wish feed [W6]`
- Her gün en az 1 anlamlı, çalışır durumda commit hedeflenir.

---

## Faz 0 — Proje Planlama, Mimari ve Müfredat Haritası
- **Branch:** `main`
- **İlişki:** *Final Proje Yönergesi (Problem Tanımı, Hedef Kitle, Mimari Planlama, Git Disiplini)*
- [x] Proje kapsamı, 3 rol (Gönüllü / Yetkili / Admin) ve çocuk gizliliği ilkelerinin belirlenmesi (`README.md`)
- [x] Faz bazlı geliştirme ve müfredat eşleştirme planının hazırlanması (`ROADMAP.md`)
- [x] `.gitignore` oluşturulması ve ilk commit'in atılması

---

## Faz 1 — Expo İskeleti, Tema Sistemi ve Rol Bazlı Navigasyon
- **Branch:** `feat/setup-navigation`
- **İlişki:** **W2** (ES6 Modüller), **W3** (Components, Routing), **W4** (Expo, StyleSheet, Flexbox, `SafeAreaView`)
- [ ] Gün 2: Expo (Blank JS) proje kurulumu ve `src/` klasör mimarisinin oluşturulması
- [ ] Gün 3: Renk paleti, tipografi sabitleri (`src/constants/`) ve temel yeniden kullanılabilir UI bileşenleri (`Button`, `Input`, `Badge`, `EmptyState`)
- [ ] Gün 4: Rol seçimli Giriş/Kayıt ekranı ve 3 rol için ayrı Tab + Stack navigasyon iskeleti

---

## Faz 2 — Çekirdek Ekranlar, Formlar ve State Yönetimi
- **Branch:** `feat/core-ui-state`
- **İlişki:** **W3** (Props, State, Hooks, Context API, Conditional/List Rendering, Forms), **W6** (`FlatList`, `TextInput`, `TouchableOpacity`, `ScrollView`, `Image`, seçim bileşenleri)
- [ ] Gün 5: **Gönüllü Ekranları** — Onaylı hayaller akışı (`FlatList`), Eşya/Deneyim & Maddi/Manevi filtreleri, arama
- [ ] Gün 6: **Hayal Detay & Destek Akışı** — Hayal detayı, destek formu (doğrulama ile) ve "Desteklerim" takip ekranı
- [ ] Gün 7: **Yetkili Ekranları** — Kurumun hayalleri listesi, "Yeni Hayal Ekle" formu, gelen destekleri onaylama ve "Gerçekleşti" işaretleme
- [ ] Gün 8: **Admin Ekranları** — Onay bekleyen hayallerin moderasyonu (Onayla / Reddet) ve özet istatistik paneli

---

## Faz 3 — Kalıcı Veri Katmanı (SQLite & AsyncStorage)
- **Branch:** `feat/local-database`
- **İlişki:** **W7** (`expo-sqlite`, `AsyncStorage`, ilişkisel veri modelleme ve kalıcılık)
- [ ] Gün 9: `expo-sqlite` veritabanı başlatma, `users`, `wishes`, `supports` tabloları ve başlangıç demo verileri (seed)
- [ ] Gün 10: Tüm CRUD işlemlerinin (hayal ekleme, admin onayı, gönüllü desteği, gerçekleşme durumu) SQLite'a bağlanması
- [ ] Gün 11: `AsyncStorage` ile oturumun korunması (uygulama kapanıp açılınca oturum ve verilerin kalıcı olması)

---

## Faz 4 — Ağ / API İletişimi, Yüklenme ve Hata Yönetimi
- **Branch:** `feat/api-error-handling`
- **İlişki:** **W8** (`axios`/`fetch`, `async/await`, REST API, `LoadingStates`, `ErrorHandling`)
- [ ] Gün 12: Açık REST API entegrasyonu (şehir/konum çözümleme veya ilham/bilgi servisi) + yüklenme göstergeleri (`ActivityIndicator`)
- [ ] Gün 13: Edge-case ve hata yönetimi (boş listeler, geçersiz form girdileri, internet bağlantısı yoksa kullanıcı dostu geri bildirim)

---

## Faz 5 — Cihaz Özellikleri ve Bonuslar
- **Branch:** `feat/device-features`
- **İlişki:** **W9** (`expo-camera`, `expo-notifications`, Leaflet Harita) & *Bonus Kriterler (i18n, Erişilebilirlik)*
- [ ] Gün 14: `expo-camera` entegrasyonu — Yetkilinin hayal görseli / gerçekleşme sonrası teşekkür görseli eklemesi (izin yönetimi ile)
- [ ] Gün 15: `expo-notifications` entegrasyonu — Hayal onaylandığında veya destek alındığında yerel bildirim gönderimi
- [ ] Gün 16: Leaflet (`react-native-webview`) ile **Şehir Bazlı Hayal Haritası** ekranı
- [ ] Gün 17: *(Bonus)* TR/EN dil desteği (i18n) ve erişilebilirlik iyileştirmeleri (kontrast, dokunma alanları)

---

## Faz 6 — Test, Cilalama, PDF Rapor ve Sunum Hazırlığı
- **Branch:** `chore/polish-and-docs`
- **İlişki:** *Functionality & Stability, Bonus Tests, Documentation & Presentation*
- [ ] Gün 18: Temel unit testler (filtreleme, doğrulama, veri yardımcı fonksiyonları) ve uçtan uca akış kontrolü
- [ ] Gün 19: Her ekranın ekran görüntülerinin alınması, `README.md` kurulum adımlarının güncellenmesi
- [ ] Gün 20: Final PDF raporu (proje tanımı, tech stack, kurulum, ekran görüntüleri, commit sayısı) ve 7–10 dk sunum içeriğinin hazırlanması
