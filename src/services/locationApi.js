// W8: Açık API bağlantısı (fetch, async/await, timeout ve ağ hatası yönetimi)

const TURKIYE_PROVINCES_URL =
  'https://api.turkiyeapi.dev/v1/provinces?fields=id,name,region,population';
const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';

const DEFAULT_TIMEOUT_MS = 8000;

/**
 * Zaman aşımı destekli fetch yardımcısı.
 * İnternet yokluğu, DNS/ağ hatası ve sunucu zaman aşımı durumlarını ayrıştırır.
 */
async function fetchJsonWithTimeout(url, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      const error = new Error(`Sunucu yanıt vermedi (HTTP ${response.status}).`);
      error.code = 'HTTP_ERROR';
      throw error;
    }

    return await response.json();
  } catch (err) {
    if (err.name === 'AbortError') {
      const timeoutError = new Error(
        'Bağlantı zaman aşımına uğradı. İnternet bağlantınızı kontrol edip tekrar deneyin.'
      );
      timeoutError.code = 'TIMEOUT';
      timeoutError.isOffline = true;
      throw timeoutError;
    }

    if (err.code === 'HTTP_ERROR') {
      throw err;
    }

    const networkError = new Error(
      'İnternet bağlantısı yok veya konum servisine ulaşılamıyor.'
    );
    networkError.code = 'NETWORK_ERROR';
    networkError.isOffline = true;
    throw networkError;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * TurkiyeAPI üzerinden Türkiye'deki 81 il listesini çeker.
 */
export async function fetchTurkishCities() {
  const payload = await fetchJsonWithTimeout(TURKIYE_PROVINCES_URL);
  const rawList = Array.isArray(payload?.data) ? payload.data : [];

  return rawList
    .map((item) => ({
      id: item.id,
      name: item.name,
      region: item.region?.tr || '',
      population: item.population || null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'tr'));
}

/**
 * Open-Meteo Geocoding API üzerinden bir şehrin konum ve bölge bilgisini çeker.
 */
export async function fetchCityInfo(cityName) {
  const query = (cityName || '').trim();
  if (!query) {
    return null;
  }

  const url = `${GEOCODING_API_URL}?name=${encodeURIComponent(
    query
  )}&count=1&language=tr&format=json`;
  const payload = await fetchJsonWithTimeout(url);
  const first = payload?.results?.[0];

  if (!first) {
    return null;
  }

  return {
    name: first.name,
    country: first.country || 'Türkiye',
    admin1: first.admin1 || '',
    latitude: first.latitude,
    longitude: first.longitude,
    population: first.population || null,
  };
}
