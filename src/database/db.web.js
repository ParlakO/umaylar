// W7 (Web Fallback - AsyncStorage) - Tarayıcı önizlemesinde expo-sqlite WASM gerektirmeden kalıcı depolama
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_SUPPORTS, INITIAL_WISHES } from '../data/mockData';

const WISHES_KEY = '@umaylar_web_wishes';
const SUPPORTS_KEY = '@umaylar_web_supports';

async function readJson(key, fallback) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

async function writeJson(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Web depolama kapalıysa sessizce bellekte devam et
  }
}

export async function initDatabase() {
  const existingWishes = await AsyncStorage.getItem(WISHES_KEY);
  if (!existingWishes) {
    await writeJson(WISHES_KEY, INITIAL_WISHES);
  }
  const existingSupports = await AsyncStorage.getItem(SUPPORTS_KEY);
  if (!existingSupports) {
    await writeJson(SUPPORTS_KEY, INITIAL_SUPPORTS);
  }
  return true;
}

export async function fetchAllWishes() {
  return readJson(WISHES_KEY, INITIAL_WISHES);
}

export async function fetchAllSupports() {
  return readJson(SUPPORTS_KEY, INITIAL_SUPPORTS);
}

export async function insertWishRecord(wish) {
  const wishes = await fetchAllWishes();
  await writeJson(WISHES_KEY, [wish, ...wishes]);
}

export async function updateWishStatusRecord(wishId, status) {
  const wishes = await fetchAllWishes();
  const next = wishes.map((w) => (w.id === wishId ? { ...w, status } : w));
  await writeJson(WISHES_KEY, next);
}

export async function insertSupportRecord(support) {
  const supports = await fetchAllSupports();
  await writeJson(SUPPORTS_KEY, [support, ...supports]);
}

export async function updateSupportStatusRecord(supportId, status) {
  const supports = await fetchAllSupports();
  const next = supports.map((s) => (s.id === supportId ? { ...s, status } : s));
  await writeJson(SUPPORTS_KEY, next);
}

export async function fulfillWishRecord(wishId, thankYouNote, thankYouPhotoUri = '') {
  const wishes = await fetchAllWishes();
  const nextWishes = wishes.map((w) =>
    w.id === wishId
      ? {
          ...w,
          status: 'fulfilled',
          thankYouNote,
          photoUri: thankYouPhotoUri || w.photoUri || '',
        }
      : w
  );
  await writeJson(WISHES_KEY, nextWishes);

  const supports = await fetchAllSupports();
  const nextSupports = supports.map((s) =>
    s.wishId === wishId ? { ...s, status: 'completed' } : s
  );
  await writeJson(SUPPORTS_KEY, nextSupports);
}
