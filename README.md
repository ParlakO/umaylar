# Umaylar

[![CI & Deploy Web (GitHub Pages)](https://github.com/ParlakO/umaylar/actions/workflows/deploy-web.yml/badge.svg)](https://github.com/ParlakO/umaylar/actions/workflows/deploy-web.yml)

> **Canlı Uygulama (Live Demo — GitHub Pages, Ücretsiz):**  
> https://parlako.github.io/umaylar/
>
> - **Otomatik CI/CD (GitHub Actions → GitHub Pages):** `main` dalına her push yapıldığında önce `npm test` (10 birim testi) çalıştırılır; testler geçtikten sonra `npx expo export --platform web` ile derlenip otomatik olarak yayına alınır.
> - **Not:** Ücretsiz statik barındırma olduğu için uyuma (sleep) süresi yoktur, doğrudan tarayıcıdan (veya telefondan) anında açılır.

Kimsesiz çocuklar yurdu ve çocuk evlerinde kalan çocukların hayallerini, onlara destek olmak isteyen gönüllülerle buluşturan mobil uygulama.

*Mobile Application Development* dersi final projesi olarak **React Native (Expo)** ile geliştiriyorum.

## Fikir Nereden Çıktı?

Çocuk evlerinde kalan çocukların bazen bir eşya (bisiklet, boya seti, kitap gibi) bazen de bir deneyim (tiyatroya gitmek, itfaiye aracını yakından görmek, maça gitmek gibi) hayali oluyor. Dışarıda da bu hayalleri gerçekleştirmek isteyen pek çok gönüllü var ama ikisini güvenli bir şekilde bir araya getiren sade bir ortam yok.

Uygulamanın adı olan **Umaylar**, Türk mitolojisinde çocukları koruyan *Umay*'dan geliyor. Çocukların gizliliğini korumak için gerçek isimleri ya da yüz fotoğrafları kesinlikle paylaşılmıyor; hayalleri sadece kurum yetkilileri yaş ve kısa bir notla giriyor, admin onayladıktan sonra gönüllülere açılıyor.

## Uygulamadaki 3 Rol

- **Gönüllü:** Onaylanmış hayallere göz atar; eşya/deneyim ya da maddi/manevi destek türüne göre filtreler, seçtiği hayali üstlenip destek teklifi bırakır ve sürecini takip eder.
- **Yetkili (Yurt Görevlisi):** Kurumu adına yeni hayal ekler, gönüllülerden gelen destek tekliflerini görüp onaylar ve hayal gerçekleştiğinde teşekkür notuyla birlikte durumu günceller.
- **Admin:** Yetkililerin eklediği hayalleri yayınlanmadan önce kontrol edip onaylar (veya reddeder) ve genel durumu takip eder.

## Kullanılan Teknolojiler

- **React Native + Expo (JavaScript):** Ders boyunca kullandığımız yapı; hem Android hem iOS'ta Expo Go üzerinden kolayca test edilebiliyor.
- **React Navigation:** Rol bazlı ekran geçişleri ve alt menü (tab) yapısı.
- **Context API + Hooks:** Giriş yapan kullanıcının rolünü ve uygulama içi verileri ekranlar arasında paylaşmak için.
- **expo-sqlite & AsyncStorage:** Hayalleri, kullanıcıları ve destek kayıtlarını telefonun kendi veritabanında saklamak; oturum bilgisini korumak için.
- **Axios / Fetch:** Şehir/konum gibi dış verileri çekerken yüklenme ve hata durumlarını yönetmek için.
- **expo-camera, expo-notifications, Leaflet (WebView):** Hayal/teşekkür görseli ekleme, durum bildirimleri ve şehir bazlı harita görünümü için.

## Ders Konularıyla İlişkisi

Projedeki her bölümü derste işlediğimiz haftalara göre kurguladım:

- **W2 (JS & ES6):** Filtreleme, istatistik hesaplama ve yardımcı fonksiyonlar.
- **W3 (React & Hooks):** Bileşen yapısı, `useState`, `useEffect`, Context API ve form yönetimi.
- **W4 (React Native & Expo):** Proje kurulumu, Flexbox düzeni, `StyleSheet` ve `SafeAreaView`.
- **W6 (Temel Bileşenler):** `FlatList` ile hayal listesi, `TextInput`, `TouchableOpacity`, `ScrollView`, `Image`.
- **W7 (Veritabanı & Depolama):** `expo-sqlite` ile `users`, `wishes`, `supports` tabloları ve `AsyncStorage` ile oturum saklama.
- **W8 (Ağ & API):** `axios`/`fetch`, `async/await`, yüklenme göstergeleri ve hata/internet yok durumları.
- **W9 (Cihaz Özellikleri):** Kamera, yerel bildirimler ve WebView üzerinden Leaflet harita.

## Klasör Yapısı

```text
MADproject/
├── README.md
├── ROADMAP.md
├── App.js
├── docs/
│   ├── FINAL_REPORT.md          # Final proje raporu (PDF'e aktarılmaya hazır)
│   └── PRESENTATION_OUTLINE.md  # 7–10 dakikalık sunum ve demo akışı
├── tests/
│   ├── validators.test.js       # Form doğrulama ve filtreleme unit testleri
│   └── locationApi.test.js      # Açık API ve çevrimdışı hata testleri
└── src/
    ├── components/              # AppButton, AppInput, Badge, WishCard, EmptyState, StatusBanner, CameraCaptureModal
    ├── screens/                 # Gönüllü (Feed, Detail, Map, Supports), Yetkili, Admin, Giriş ve Profil
    ├── navigation/              # Rol bazlı Stack ve Bottom Tab geçişleri
    ├── context/                 # AuthContext, WishContext, LanguageContext (TR/EN)
    ├── database/                # expo-sqlite (db.js) ve web uyumlu fallback (db.web.js)
    ├── services/                # locationApi.js (TurkiyeAPI + Open-Meteo) ve notificationService.js
    ├── constants/               # Tema renkleri, roller, kategoriler ve durum etiketleri
    └── utils/                   # Form doğrulama ve filtreleme yardımcıları
```

## Geliştirme Geçmişi (Timeline)

Her aşamada yapılan işler, ilgili ders haftaları ve push tarihleri aşağıda düzenli olarak güncelleniyor:

| Tarih | Faz / Branch | İlgili Hafta | Yapılanlar |
| :--- | :--- | :--- | :--- |
| 04.12.2026 | Faz 0 (`main`) | Planlama & Git | Proje fikri, 3 rol akışı, klasör mimarisi, `README.md`, `ROADMAP.md` ve `.gitignore` oluşturuldu. |
| 04.12.2026 | Faz 1 (`feat/setup-navigation`) | W2, W3, W4 | Expo (Blank JS) kurulumu, tema sabitleri, doğrulama yardımcıları, ortak bileşenler (`AppButton`, `AppInput`, `Badge`, `WishCard`), 3 rollü giriş ekranı ve rol bazlı Stack/Tab navigasyonu kuruldu. |
| 04.12.2026 | Faz 2 (`feat/core-ui-state`) | W3, W6 | Gönüllü (filtreli hayal akışı, detay & destek formu, desteklerim), Kurum Yetkilisi (kurum hayalleri, yeni hayal ekleme, destek onaylama & gerçekleşti yapma) ve Admin (moderasyon & özet istatistik) ekranları tamamlandı. |
| 06.12.2026 | Faz 3 (`feat/local-database`) | W7 | `expo-sqlite` ile `users`, `wishes`, `supports` tabloları ve CRUD sorguları yazıldı; `WishContext` SQLite'a, `AuthContext` ise kalıcı oturum için `AsyncStorage`'a bağlandı. |
| 08.12.2026 | Faz 4 (`feat/api-error-handling`) | W8 | TurkiyeAPI ve Open-Meteo Geocoding açık API servisi (`locationApi.js`) eklendi; `ActivityIndicator`, çevrimdışı/hata bildirimleri (`StatusBanner`), satır içi form doğrulama ve filtre sıfırlamalı boş durum ekranları bağlandı. |
| 10.12.2026 | Faz 5 (`feat/device-features`) | W9 + Bonus | `expo-camera` ile hayal/teşekkür fotoğrafı çekme, `expo-notifications` ile yerel destek/gerçekleşme bildirimleri, `WebView` + Leaflet şehir bazlı hayal haritası, TR/EN dil seçeneği (`LanguageContext`), erişilebilirlik etiketleri ve web uyumlu `db.web.js` eklendi. |
| 13.12.2026 | Faz 6 (`chore/polish-and-docs`) | Test & Teslim | `node:test` ile 10 birim testi (`validators` ve `locationApi`) eklendi, final rapor ([FINAL_REPORT.md](./docs/FINAL_REPORT.md)) ve sunum planı ([PRESENTATION_OUTLINE.md](./docs/PRESENTATION_OUTLINE.md)) oluşturuldu, `README.md` ve `ROADMAP.md` tamamlandı. |
| 14.12.2026 | UI Redesign (`feat/ui-redesign`) | Arayüz Yenileme | Plus Jakarta Sans tipografi ölçeği, gölge/renk tokenları, lisanslı gönüllülük görselleri (`assets/CREDITS.md`), özel Umaylar logosu/favicon, hero fotoğraflı ve geniş ekran split giriş ekranı, ortalanmış web düzeni, yenilenen kartlar ve güncel PDF rapor/sunum eklendi. |

## Çalışma Planı

Projeyi tek seferde yazıp bırakmak yerine aşamalara böldüm. Günlük ilerleme ve commit planı [ROADMAP.md](./ROADMAP.md) dosyasında yer alıyor.

## Kurulum ve Çalıştırma

```bash
# 1. Repoyu klonla
git clone https://github.com/ParlakO/umaylar.git
cd umaylar

# 2. Bağımlılıkları yükle (Node.js LTS gereklidir)
npm install

# 3. Birim testlerini çalıştır
npm test

# 4. Expo geliştirme sunucusunu başlat (mobil veya web)
npx expo start
# Tarayıcıda açmak için:
npx expo start --web
```

Telefonunda **Expo Go** uygulamasını açıp terminaldeki QR kodu okutarak (veya emülatör/web üzerinden) test edebilirsin.

## Rapor ve Sunum Dokümanları

- [Final Proje Raporu — PDF (docs/Umaylar_Final_Report.pdf)](./docs/Umaylar_Final_Report.pdf)
- [16:9 Sunum Slaytları — PDF (docs/Umaylar_Presentation.pdf)](./docs/Umaylar_Presentation.pdf)
- [Final Proje Raporu — Markdown (docs/FINAL_REPORT.md)](./docs/FINAL_REPORT.md)
- [Sunum ve Canlı Demo Planı — Markdown (docs/PRESENTATION_OUTLINE.md)](./docs/PRESENTATION_OUTLINE.md)
