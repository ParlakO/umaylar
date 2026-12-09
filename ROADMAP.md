# Umaylar — Çalışma ve Commit Planı

Projeyi tek seferde değil, parça parça ve her gün düzenli commit atarak ilerleteceğim. Her fazı kendi branch'inde geliştirip bitince `main` dalına birleştirmeyi planlıyorum.

Commit mesajlarında ne yaptığımı kısa ve net yazıp ilgili ders haftasını da yanına ekleyeceğim (örneğin: `feat(db): add SQLite tables for wishes [W7]`).

---

## Faz 0 — Planlama ve İlk Commit (`main`)
*Konu: Proje tanımı, mimari ve Git başlangıcı*
- [x] Proje fikrini, 3 rolü ve ders konularıyla bağlantısını yaz (`README.md`)
- [x] Aşamalı geliştirme planını çıkar (`ROADMAP.md`)
- [x] `.gitignore` ekle ve ilk commit'i at

## Faz 1 — Expo Kurulumu, Tasarım Temeli ve Navigasyon (`feat/setup-navigation`)
*İlgili haftalar: W2, W3, W4*
- [x] Gün 2: Expo (Blank JS) projesini oluştur, `src/` klasörlerini düzenle
- [x] Gün 3: Ortak renk paleti ve temel bileşenleri yaz (buton, input, kart, etiket)
- [x] Gün 4: Gönüllü / Yetkili / Admin giriş ekranını ve her rolün kendi menü/ekran geçişlerini kur

## Faz 2 — Ana Ekranlar ve Formlar (`feat/core-ui-state`)
*İlgili haftalar: W3, W6*
- [x] Gün 5: Gönüllü ana ekranı — hayal listesi (`FlatList`), eşya/deneyim ve maddi/manevi filtreleri
- [x] Gün 6: Hayal detay ekranı, destek teklifi formu ve "Desteklerim" sayfası
- [x] Gün 7: Yetkili ekranı — yeni hayal ekleme formu, gelen destekleri onaylama ve "Gerçekleşti" yapma
- [x] Gün 8: Admin ekranı — bekleyen hayalleri onaylama/reddetme ve basit özet sayıları

## Faz 3 — Yerel Veritabanı ve Oturum (`feat/local-database`)
*İlgili haftalar: W7*
- [x] Gün 9: `expo-sqlite` kurulumu, `users`, `wishes`, `supports` tabloları ve birkaç örnek veri
- [x] Gün 10: Ekleme, onaylama, destek olma ve güncelleme işlemlerini SQLite'a bağla
- [x] Gün 11: `AsyncStorage` ile giriş yapan kullanıcıyı hatırla, uygulama kapanıp açılınca veriler kaybolmasın

## Faz 4 — API Bağlantısı ve Hata Yönetimi (`feat/api-error-handling`)
*İlgili haftalar: W8*
- [x] Gün 12: Ücretsiz bir açık API ile şehir/konum bilgisini çek, yüklenme (`ActivityIndicator`) ekle
- [x] Gün 13: Boş liste, hatalı form girişi ve internet yok durumları için anlaşılır uyarılar ekle

## Faz 5 — Kamera, Bildirim, Harita ve Ekstralar (`feat/device-features`)
*İlgili haftalar: W9 + Bonuslar*
- [x] Gün 14: `expo-camera` ile yetkilinin hayal veya teşekkür fotoğrafı ekleyebilmesi
- [x] Gün 15: `expo-notifications` ile destek onayı ve hayal gerçekleşme bildirimi
- [x] Gün 16: WebView + Leaflet kullanarak şehir bazlı basit hayal haritası
- [x] Gün 17: *(Bonus)* TR/EN dil seçeneği ve okunabilirlik/erişilebilirlik düzenlemeleri

## Faz 6 — Test, Son Dokunuşlar ve Teslim (`chore/polish-and-docs`)
*Konu: Stabilite, test, rapor ve sunum*
- [ ] Gün 18: Temel unit testler (filtreleme, form kontrolleri) ve baştan sona hata kontrolü
- [ ] Gün 19: Tüm ekranların ekran görüntülerini al, `README.md` kurulum adımlarını tamamla
- [ ] Gün 20: Final PDF raporunu ve 7–10 dakikalık sunumu hazırla
