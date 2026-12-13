import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchTurkishCities, fetchCityInfo } from '../src/services/locationApi.js';

test('fetchTurkishCities parses and sorts provinces from API payload', async () => {
  const originalFetch = global.fetch;
  global.fetch = async () => ({
    ok: true,
    json: async () => ({
      data: [
        { id: 34, name: 'İstanbul', region: { tr: 'Marmara' }, population: 15000000 },
        { id: 6, name: 'Ankara', region: { tr: 'İç Anadolu' }, population: 5700000 },
      ],
    }),
  });

  try {
    const cities = await fetchTurkishCities();
    assert.equal(cities.length, 2);
    assert.equal(cities[0].name, 'Ankara');
    assert.equal(cities[0].region, 'İç Anadolu');
    assert.equal(cities[1].name, 'İstanbul');
  } finally {
    global.fetch = originalFetch;
  }
});

test('fetchCityInfo returns null for blank city name without network call', async () => {
  const result = await fetchCityInfo('   ');
  assert.equal(result, null);
});

test('fetchCityInfo maps Open-Meteo geocoding payload cleanly', async () => {
  const originalFetch = global.fetch;
  global.fetch = async () => ({
    ok: true,
    json: async () => ({
      results: [
        {
          name: 'İzmir',
          country: 'Türkiye',
          admin1: 'İzmir',
          latitude: 38.4237,
          longitude: 27.1428,
          population: 2948160,
        },
      ],
    }),
  });

  try {
    const info = await fetchCityInfo('İzmir');
    assert.equal(info.name, 'İzmir');
    assert.equal(info.latitude, 38.4237);
    assert.equal(info.longitude, 27.1428);
  } finally {
    global.fetch = originalFetch;
  }
});

test('fetchTurkishCities throws structured offline error on network failure', async () => {
  const originalFetch = global.fetch;
  global.fetch = async () => {
    throw new TypeError('Network request failed');
  };

  try {
    await assert.rejects(
      () => fetchTurkishCities(),
      (err) => err.code === 'NETWORK_ERROR' && err.isOffline === true
    );
  } finally {
    global.fetch = originalFetch;
  }
});

test('fetchTurkishCities throws HTTP_ERROR when response is not ok', async () => {
  const originalFetch = global.fetch;
  global.fetch = async () => ({
    ok: false,
    status: 503,
  });

  try {
    await assert.rejects(
      () => fetchTurkishCities(),
      (err) => err.code === 'HTTP_ERROR'
    );
  } finally {
    global.fetch = originalFetch;
  }
});
