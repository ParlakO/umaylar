// W9: WebView + Leaflet kullanarak şehir bazlı hayal haritası (Kırmızı tema & Koyu/Aydınlık destekli)
import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { WISH_STATUS } from '../../constants/options';
import { useWishes } from '../../context/WishContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';

let WebView = null;
if (Platform.OS !== 'web') {
  WebView = require('react-native-webview').WebView;
}

const CITY_COORDS = {
  adana: [37.0, 35.3213],
  ankara: [39.9334, 32.8597],
  antalya: [36.8969, 30.7133],
  bursa: [40.1885, 29.061],
  diyarbakır: [37.9144, 40.2306],
  erzurum: [39.9043, 41.2679],
  eskişehir: [39.7767, 30.5206],
  gaziantep: [37.0662, 37.3833],
  hatay: [36.2023, 36.1613],
  istanbul: [41.0082, 28.9784],
  izmir: [38.4237, 27.1428],
  kayseri: [38.7312, 35.4787],
  kocaeli: [40.8533, 29.8815],
  konya: [37.8746, 32.4932],
  malatya: [38.3552, 38.3095],
  mersin: [36.8121, 34.6415],
  muğla: [37.2153, 28.3636],
  samsun: [41.2867, 36.33],
  şanlıurfa: [37.1591, 38.7969],
  trabzon: [41.0027, 39.7168],
  van: [38.5012, 43.3729],
};

function getCityCoords(cityName) {
  const key = (cityName || '').trim().toLocaleLowerCase('tr');
  return CITY_COORDS[key] || [39.0, 35.2];
}

function buildLeafletHtml(cityGroups, isDark) {
  const markersJson = JSON.stringify(cityGroups);
  const tileUrl = isDark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  const openColor = isDark ? '#F43F5E' : '#C81E2B';
  const fulfilledColor = isDark ? '#4ADE80' : '#15803D';

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; font-family: -apple-system, BlinkMacSystemFont, sans-serif; }
    .popup-title { font-weight: 700; color: #C81E2B; font-size: 14px; margin-bottom: 4px; }
    .popup-meta { font-size: 12px; color: #6B4C52; margin-bottom: 4px; }
    .popup-list { margin: 4px 0 0 14px; padding: 0; font-size: 12px; color: #1F1215; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    var map = L.map('map').setView([39.0, 35.2], 5);
    L.tileLayer('${tileUrl}', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    var groups = ${markersJson};
    groups.forEach(function(g) {
      var marker = L.circleMarker([g.lat, g.lng], {
        radius: Math.min(18, 9 + g.total * 2),
        fillColor: g.open > 0 ? '${openColor}' : '${fulfilledColor}',
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9
      }).addTo(map);

      var itemsHtml = g.titles.slice(0, 4).map(function(t) {
        return '<li>' + t.replace(/</g, '&lt;') + '</li>';
      }).join('');

      marker.bindPopup(
        '<div class="popup-title">' + g.city + ' (' + g.total + ')</div>' +
        '<div class="popup-meta">Açık: ' + g.open + ' • Gerçekleşen: ' + g.fulfilled + '</div>' +
        '<ul class="popup-list">' + itemsHtml + '</ul>'
      );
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

  const cityGroups = useMemo(() => {
    const publicWishes = wishes.filter(
      (w) =>
        w.status === WISH_STATUS.OPEN ||
        w.status === WISH_STATUS.CLAIMED ||
        w.status === WISH_STATUS.FULFILLED
    );

    const map = {};
    publicWishes.forEach((w) => {
      const cityName = (w.city || 'Belirtilmedi').trim();
      if (!map[cityName]) {
        const [lat, lng] = getCityCoords(cityName);
        map[cityName] = {
          city: cityName,
          lat,
          lng,
          total: 0,
          open: 0,
          fulfilled: 0,
          titles: [],
        };
      }
      map[cityName].total += 1;
      if (w.status === WISH_STATUS.OPEN) map[cityName].open += 1;
      if (w.status === WISH_STATUS.FULFILLED) map[cityName].fulfilled += 1;
      map[cityName].titles.push(w.title);
    });

    return Object.values(map).sort((a, b) => b.total - a.total);
  }, [wishes]);

  const leafletHtml = useMemo(() => buildLeafletHtml(cityGroups, isDark), [cityGroups, isDark]);

  return (
    <View style={styles.container}>
      <View style={styles.headerBanner}>
        <Ionicons name="map-outline" size={18} color={colors.primary} />
        <Text style={styles.headerText}>{t('mapSubtitle')}</Text>
      </View>

      <View style={styles.mapContainer}>
        {Platform.OS === 'web' ? (
          <iframe
            title="Umaylar Leaflet Map"
            srcDoc={leafletHtml}
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        ) : WebView ? (
          <WebView
            originWhitelist={['*']}
            source={{ html: leafletHtml }}
            style={styles.webview}
            javaScriptEnabled
            domStorageEnabled
          />
        ) : null}
      </View>

      <Text style={styles.sectionTitle}>{t('mapCityListTitle')}</Text>
      <ScrollView contentContainerStyle={styles.cityList}>
        {cityGroups.map((group) => (
          <View key={group.city} style={styles.cityRow}>
            <View style={styles.cityLeft}>
              <Ionicons name="location" size={18} color={colors.primary} />
              <Text style={styles.cityName}>{group.city}</Text>
            </View>
            <Text style={styles.cityStats}>
              {group.total} {t('wishesCount')} • {group.open} {t('openCount')} • {group.fulfilled}{' '}
              {t('fulfilledCount')}
            </Text>
          </View>
        ))}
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
      fontSize: 12,
      fontFamily: FONTS.semiBold,
      color: colors.primaryDark,
    },
    mapContainer: {
      height: 310,
      margin: SPACING.md,
      borderRadius: RADIUS.lg,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.borderLight,
      backgroundColor: colors.surface,
      ...SHADOWS.sm,
    },
    webview: {
      flex: 1,
    },
    sectionTitle: {
      fontSize: 15,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginHorizontal: SPACING.md,
      marginBottom: SPACING.sm,
    },
    cityList: {
      paddingHorizontal: SPACING.md,
      paddingBottom: SPACING.xl,
      gap: 8,
    },
    cityRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.surface,
      padding: SPACING.md,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.borderLight,
      ...SHADOWS.sm,
    },
    cityLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    cityName: {
      fontSize: 15,
      fontFamily: FONTS.bold,
      color: colors.text,
    },
    cityStats: {
      fontSize: 12,
      fontFamily: FONTS.semiBold,
      color: colors.textSecondary,
    },
  });
