// Gerçek T.C. Aile ve Sosyal Hizmetler Bakanlığı Çocuk Evleri Siteleri Haritası (Leaflet + WebView/iframe)
import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { WISH_STATUS } from '../../constants/options';
import { findInstitutionLocation } from '../../data/realInstitutions';
import { useWishes } from '../../context/WishContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';

let WebView = null;
if (Platform.OS !== 'web') {
  WebView = require('react-native-webview').WebView;
}

function buildLeafletHtml(sites, isDark) {
  const sitesJson = JSON.stringify(sites);
  const tileUrl = isDark
    ? 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
    : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
  const darkLabelsLayer = isDark
    ? "L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16 }).addTo(map);"
    : '';
  const openColor = isDark ? '#F43F5E' : '#C81E2B';
  const claimedColor = '#D97706';
  const fulfilledColor = '#16A34A';

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map {
      margin: 0; padding: 0; width: 100%; height: 100%;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: ${isDark ? '#140B0D' : '#FFF8F8'};
    }
    .pin-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 2.5px solid #ffffff;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);
    }
    .pin-num {
      transform: rotate(45deg);
      color: #ffffff;
      font-size: 12px;
      font-weight: 800;
      line-height: 1;
    }
    .leaflet-popup-content-wrapper {
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
    }
    .leaflet-popup-content {
      margin: 12px 14px;
      min-width: 210px;
    }
    .popup-badge {
      display: inline-block;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: #C81E2B;
      background: #FDECEE;
      padding: 2px 7px;
      border-radius: 999px;
      margin-bottom: 5px;
    }
    .popup-title {
      font-weight: 700;
      color: #1F1215;
      font-size: 13.5px;
      line-height: 1.3;
      margin-bottom: 4px;
    }
    .popup-addr {
      font-size: 11.5px;
      color: #6B4C52;
      margin-bottom: 6px;
      line-height: 1.35;
    }
    .popup-stats {
      font-size: 11.5px;
      font-weight: 600;
      color: #99131F;
      padding: 4px 0;
      border-top: 1px solid #F0D3D7;
      border-bottom: 1px solid #F0D3D7;
      margin-bottom: 6px;
    }
    .popup-list {
      margin: 0 0 0 15px;
      padding: 0;
      font-size: 11.5px;
      color: #1F1215;
      line-height: 1.45;
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    var map = L.map('map', { zoomControl: true }).setView([39.15, 35.15], 5);
    L.tileLayer('${tileUrl}', {
      maxZoom: 18,
      attribution: '&copy; Esri'
    }).addTo(map);
    ${darkLabelsLayer}

    var sites = ${sitesJson};
    var markerMap = {};

    function esc(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    sites.forEach(function(s) {
      var bg = s.open > 0 ? '${openColor}' : (s.claimed > 0 ? '${claimedColor}' : '${fulfilledColor}');
      var icon = L.divIcon({
        className: '',
        html: '<div class="pin-wrap" style="background:' + bg + ';"><span class="pin-num">' + s.total + '</span></div>',
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30]
      });

      var marker = L.marker([s.lat, s.lng], { icon: icon }).addTo(map);
      var itemsHtml = s.titles.slice(0, 4).map(function(t) {
        return '<li>' + esc(t) + '</li>';
      }).join('');

      marker.bindPopup(
        '<div class="popup-badge">' + esc(s.district ? s.district + ' / ' + s.city : s.city) + '</div>' +
        '<div class="popup-title">' + esc(s.name) + '</div>' +
        '<div class="popup-addr">' + esc(s.address) + '</div>' +
        '<div class="popup-stats">Toplam: ' + s.total + ' • Açık: ' + s.open + ' • Gerçekleşen: ' + s.fulfilled + '</div>' +
        '<ul class="popup-list">' + itemsHtml + '</ul>'
      );

      markerMap[s.key] = marker;
    });

    window.focusSite = function(key, lat, lng) {
      map.flyTo([lat, lng], 13, { duration: 0.8 });
      if (markerMap[key]) {
        setTimeout(function() { markerMap[key].openPopup(); }, 350);
      }
    };

    window.resetTurkey = function() {
      map.closePopup();
      map.flyTo([39.15, 35.15], 5, { duration: 0.7 });
    };

    window.addEventListener('message', function(ev) {
      try {
        var msg = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
        if (msg && msg.type === 'FOCUS') {
          window.focusSite(msg.key, msg.lat, msg.lng);
        } else if (msg && msg.type === 'RESET') {
          window.resetTurkey();
        }
      } catch (e) {}
    });
  </script>
</body>
</html>`;
}

export default function WishMapScreen() {
  const { wishes } = useWishes();
  const { t } = useLanguage();
  const { colors, isDark } = useTheme();
  const styles = useThemedStyles(createStyles);

  const webViewRef = useRef(null);
  const iframeRef = useRef(null);
  const [selectedKey, setSelectedKey] = useState(null);
  const { width } = useWindowDimensions();
  const mapHeight = width >= 768 ? 360 : 275;

  const institutionGroups = useMemo(() => {
    const publicWishes = wishes.filter(
      (w) =>
        w.status === WISH_STATUS.OPEN ||
        w.status === WISH_STATUS.CLAIMED ||
        w.status === WISH_STATUS.FULFILLED
    );

    const map = {};
    publicWishes.forEach((w) => {
      const loc = findInstitutionLocation(w.institution, w.city);
      const key = loc.name;
      if (!map[key]) {
        map[key] = {
          key,
          name: loc.name,
          district: loc.district,
          city: loc.city || w.city,
          address: loc.address,
          lat: loc.lat,
          lng: loc.lng,
          total: 0,
          open: 0,
          claimed: 0,
          fulfilled: 0,
          titles: [],
        };
      }
      map[key].total += 1;
      if (w.status === WISH_STATUS.OPEN) map[key].open += 1;
      if (w.status === WISH_STATUS.CLAIMED) map[key].claimed += 1;
      if (w.status === WISH_STATUS.FULFILLED) map[key].fulfilled += 1;
      map[key].titles.push(w.title);
    });

    return Object.values(map).sort((a, b) => b.open - a.open || b.total - a.total);
  }, [wishes]);

  const totalWishesCount = useMemo(
    () => institutionGroups.reduce((acc, item) => acc + item.total, 0),
    [institutionGroups]
  );

  const leafletHtml = useMemo(
    () => buildLeafletHtml(institutionGroups, isDark),
    [institutionGroups, isDark]
  );

  const handleSelectInstitution = (site) => {
    setSelectedKey(site.key);
    if (Platform.OS === 'web') {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ type: 'FOCUS', key: site.key, lat: site.lat, lng: site.lng }),
        '*'
      );
    } else if (webViewRef.current) {
      const safeKey = JSON.stringify(site.key);
      webViewRef.current.injectJavaScript(
        `window.focusSite(${safeKey}, ${site.lat}, ${site.lng}); true;`
      );
    }
  };

  const handleResetView = () => {
    setSelectedKey(null);
    if (Platform.OS === 'web') {
      iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ type: 'RESET' }), '*');
    } else if (webViewRef.current) {
      webViewRef.current.injectJavaScript('window.resetTurkey(); true;');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerBanner}>
        <Ionicons name="business-outline" size={18} color={colors.primary} />
        <Text style={styles.headerText}>
          {institutionGroups.length} Gerçek Çocuk Evleri Sitesi • {totalWishesCount} Yayındaki Hayal
        </Text>
        <TouchableOpacity onPress={handleResetView} style={styles.resetPill} activeOpacity={0.8}>
          <Ionicons name="locate-outline" size={14} color={colors.primary} />
          <Text style={styles.resetPillText}>Türkiye</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.mapContainer, { height: mapHeight }]}>
        {Platform.OS === 'web' ? (
          <iframe
            ref={iframeRef}
            title="Umaylar Gerçek Çocuk Evleri Siteleri Haritası"
            srcDoc={leafletHtml}
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        ) : WebView ? (
          <WebView
            ref={webViewRef}
            originWhitelist={['*']}
            source={{ html: leafletHtml, baseUrl: 'https://parlako.github.io' }}
            style={styles.webview}
            javaScriptEnabled
            domStorageEnabled
            mixedContentMode="compatibility"
          />
        ) : null}
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
          <Text style={styles.legendText}>Açık Hayal</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#D97706' }]} />
          <Text style={styles.legendText}>Üstlenildi</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#16A34A' }]} />
          <Text style={styles.legendText}>Gerçekleşti</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>
        Çocuk Evleri Siteleri (Odaklanmak için dokunun)
      </Text>

      <ScrollView contentContainerStyle={styles.siteList}>
        {institutionGroups.map((site) => {
          const isSelected = selectedKey === site.key;
          const pinColor =
            site.open > 0 ? colors.primary : site.claimed > 0 ? '#D97706' : '#16A34A';

          return (
            <TouchableOpacity
              key={site.key}
              activeOpacity={0.85}
              onPress={() => handleSelectInstitution(site)}
              style={[styles.siteCard, isSelected && styles.siteCardActive]}
            >
              <View style={[styles.pinBadge, { backgroundColor: pinColor }]}>
                <Text style={styles.pinBadgeText}>{site.total}</Text>
              </View>
              <View style={styles.siteBody}>
                <Text style={styles.siteName} numberOfLines={2}>
                  {site.name}
                </Text>
                <Text style={styles.siteAddress} numberOfLines={1}>
                  {site.address}
                </Text>
                <Text style={styles.siteStats}>
                  {site.open} {t('openCount')} • {site.fulfilled} {t('fulfilledCount')}
                </Text>
              </View>
              <Ionicons name="navigate-outline" size={18} color={colors.primary} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    headerBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
      backgroundColor: colors.primaryLight,
    },
    headerText: {
      flex: 1,
      fontSize: 12.5,
      fontFamily: FONTS.semiBold,
      color: colors.primaryDark,
    },
    resetPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: RADIUS.full,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    resetPillText: {
      fontSize: 11.5,
      fontFamily: FONTS.bold,
      color: colors.primary,
    },
    mapContainer: {
      marginHorizontal: SPACING.md,
      marginTop: SPACING.sm + 2,
      marginBottom: SPACING.sm,
      borderRadius: RADIUS.lg,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.borderLight,
      backgroundColor: colors.surface,
      ...SHADOWS.md,
    },
    webview: {
      flex: 1,
    },
    legendRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      marginBottom: SPACING.sm,
      paddingHorizontal: SPACING.md,
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    legendDot: {
      width: 10,
      height: 10,
      borderRadius: RADIUS.full,
    },
    legendText: {
      fontSize: 11.5,
      fontFamily: FONTS.medium,
      color: colors.textSecondary,
    },
    sectionTitle: {
      fontSize: 14.5,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginHorizontal: SPACING.md,
      marginBottom: SPACING.sm,
    },
    siteList: {
      paddingHorizontal: SPACING.md,
      paddingBottom: SPACING.xl,
      gap: 8,
    },
    siteCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: colors.surface,
      padding: SPACING.md - 2,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.borderLight,
      ...SHADOWS.sm,
    },
    siteCardActive: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLight,
    },
    pinBadge: {
      width: 32,
      height: 32,
      borderRadius: RADIUS.full,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pinBadgeText: {
      fontSize: 13,
      fontFamily: FONTS.bold,
      color: colors.white,
    },
    siteBody: {
      flex: 1,
    },
    siteName: {
      fontSize: 14,
      fontFamily: FONTS.bold,
      color: colors.text,
      lineHeight: 19,
    },
    siteAddress: {
      fontSize: 12,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      marginTop: 2,
    },
    siteStats: {
      fontSize: 11.5,
      fontFamily: FONTS.semiBold,
      color: colors.primary,
      marginTop: 3,
    },
  });
