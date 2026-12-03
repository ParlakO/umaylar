# Umaylar

> **Çocukların hayallerini gönüllülerle buluşturan güvenli sosyal dayanışma mobil uygulaması**

*Mobile Application Development* dersi final projesi kapsamında **React Native (Expo)** ile geliştirilmektedir.

---

## 1. Problem Tanımı ve Amaç

Çocuk evleri ve sevgi evleri gibi kurumlarda kalan çocukların hem **eşya** (bisiklet, resim seti, kitap vb.) hem de **deneyim** (itfaiye aracına binmek, tiyatroya gitmek, spor maçı izlemek vb.) hayalleri, çoğu zaman bu hayalleri gerçekleştirmek isteyen gönüllülerle sistematik ve güvenli bir biçimde buluşamamaktadır.

**Umaylar**, Türk mitolojisinde çocukların koruyucusu olan *Umay*'dan ilham alır. Kurum yetkililerinin çocukların hayallerini gizlilik ilkelerine uygun şekilde paylaşmasını, admin onayından geçmesini ve gönüllülerin maddi veya manevi destekle bu hayalleri gerçekleştirmesini sağlayan uçtan uca bir mobil platform sunar.

### Çocuk Gizliliği ve Güvenlik İlkeleri
- Çocukların gerçek ad-soyad, kimlik bilgisi veya yüz fotoğrafları platformda **paylaşılmaz**.
- Hayaller yalnızca **yaş, takma ad/baş harf, şehir/kurum ve hayal açıklaması** ile yayınlanır.
- Her hayal önce **Kurum Yetkilisi** tarafından oluşturulur, ardından **Admin onayından** geçtikten sonra gönüllülere açılır.

---

## 2. Hedef Kitle ve Kullanıcı Rolleri

| Rol | Sorumluluklar ve Temel Akış |
| :--- | :--- |
| **Gönüllü (Volunteer)** | Onaylı hayalleri keşfeder; tür (*Eşya / Deneyim*), destek şekli (*Maddi / Manevi*) ve şehre göre filtreler; hayal detayını inceler, destek talebi oluşturur ve üstlendiği hayallerin durumunu takip eder. |
| **Yetkili (Institution Officer)** | Kurumu adına yeni hayal ekler (görsel/çizim ekleme dahil), hayallere gelen gönüllü destek taleplerini inceler, onaylar ve hayal gerçekleştiğinde teşekkür notuyla birlikte *"Gerçekleşti"* olarak işaretler. |
| **Admin (System Admin)** | Yeni eklenen hayalleri ve yetkili taleplerini denetler/onaylar, uygunsuz kayıtları reddeder ve sistem geneli özet istatistikleri görüntüler. |

---

## 3. Teknoloji Yığını (Tech Stack)

| Katman | Teknoloji | Seçim Gerekçesi |
| :--- | :--- | :--- |
| **Framework** | React Native + Expo (JavaScript) | Ders müfredatı ile birebir uyumlu, iOS & Android tek kod tabanı, Expo Go ile hızlı canlı demo |
| **Navigasyon** | React Navigation (Stack + Bottom Tabs) | Rol bazlı ekran geçişleri ve alt sekme yapısı |
| **State Yönetimi** | React Context API + Custom Hooks | Rol oturumu, hayal listesi ve filtre durumunun temiz paylaşımı |
| **Yerel Veritabanı** | `expo-sqlite` | İlişkisel veri modeli (`users`, `wishes`, `supports`) ile kalıcı ve çevrimdışı çalışabilir depolama |
| **Oturum & Tercihler** | `@react-native-async-storage/async-storage` | Aktif oturum, dil ve kullanıcı tercihlerinin saklanması |
| **Ağ / API** | `axios` / `fetch` + `async/await` | Şehir/konum bilgisi ve açık REST API entegrasyonu, loading ve hata yönetimi |
| **Cihaz Özellikleri** | `expo-camera`, `expo-notifications`, `react-native-webview` (Leaflet) | Görsel ekleme, durum bildirimleri ve API anahtarı gerektirmeyen şehir bazlı hayal haritası |

---

## 4. Ders Müfredatı ile İlişkilendirme (W2 – W9)

| Hafta | Ders Konusu | Umaylar Projesindeki Karşılığı |
| :--- | :--- | :--- |
| **W2** | JavaScript & ES6+ Temelleri | Modüler yardımcı fonksiyonlar, `map/filter/reduce` ile hayal filtreleme ve istatistik hesaplama |
| **W3** | React Temelleri & Hooks | Fonksiyonel bileşenler, `useState`, `useEffect`, Context API ile rol/oturum paylaşımı, kontrollü formlar |
| **W4** | React Native & Expo Mimarisi | Expo proje yapısı, Flexbox & `StyleSheet`, `SafeAreaView`, tutarlı renk/tipografi sistemi |
| **W6** | Temel UI Bileşenleri | `FlatList` ile hayal akışı, `TextInput`, `Picker`/seçim kartları, `TouchableOpacity`, `ScrollView`, `Image` |
| **W7** | Veri Saklama & Yerel DB | `expo-sqlite` ile ilişkisel tablolar (`users`, `wishes`, `supports`) + `AsyncStorage` oturum saklama |
| **W8** | Ağ, REST API, Loading & Hata Yönetimi | `axios` + `async/await` ile açık API çağrıları, `ActivityIndicator` yüklenme ekranları ve hata/offline mesajları |
| **W9** | Kamera, Bildirimler & Harita | `expo-camera` (hayal/teşekkür görseli), `expo-notifications` (onay/gerçekleşme bildirimi), Leaflet harita |

---

## 5. Planlanan Klasör Yapısı

```text
MADproject/
├── README.md              # Proje özeti, mimari ve müfredat eşleşmesi
├── ROADMAP.md             # Faz bazlı geliştirme ve günlük commit planı
├── App.js                 # Uygulama giriş noktası ve navigasyon kökü
├── src/
│   ├── components/        # Tekrar kullanılabilir UI bileşenleri (WishCard, RoleBadge, EmptyState...)
│   ├── screens/           # Rol bazlı ekranlar (auth/, volunteer/, officer/, admin/)
│   ├── navigation/        # Stack & Tab navigasyon tanımları
│   ├── context/           # AuthContext, WishContext, Theme/Language Context
│   ├── database/          # expo-sqlite şema, seed verileri ve CRUD fonksiyonları
│   ├── services/          # REST API (W8) ve bildirim yardımcıları (W9)
│   ├── constants/         # Renk paleti, tipografi, roller ve kategoriler
│   └── utils/             # Doğrulama (validation) ve tarih/metin yardımcıları
└── __tests__/             # Temel birim testleri (Bonus)
```

---

## 6. Geliştirme Takvimi

Detaylı faz planı, branch stratejisi ve günlük commit takibi için [ROADMAP.md](./ROADMAP.md) dosyasına bakınız.

---

## 7. Kurulum ve Çalıştırma

> *Faz 1 (Expo proje kurulumu) tamamlandığında güncel kurulum ve çalıştırma komutları buraya eklenecektir.*
