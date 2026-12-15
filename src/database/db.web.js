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

function mergeWishes(existingList, seedList) {
  const seedById = new Map(seedList.map((item) => [item.id, item]));
  const updated = existingList.map((item) => {
    const seed = seedById.get(item.id);
    return seed ? { ...item, institution: seed.institution } : item;
  });
  const existingIds = new Set(updated.map((item) => item.id));
  const missing = seedList.filter((item) => !existingIds.has(item.id));
  return [...updated, ...missing];
}

function mergeById(existingList, seedList) {
  const existingIds = new Set(existingList.map((item) => item.id));
  const missing = seedList.filter((item) => !existingIds.has(item.id));
  return missing.length > 0 ? [...existingList, ...missing] : existingList;
}

export async function initDatabase() {
  const existingWishes = await readJson(WISHES_KEY, null);
  if (!Array.isArray(existingWishes)) {
    await writeJson(WISHES_KEY, INITIAL_WISHES);
  } else {
    await writeJson(WISHES_KEY, mergeWishes(existingWishes, INITIAL_WISHES));
  }

  const existingSupports = await readJson(SUPPORTS_KEY, null);
  if (!Array.isArray(existingSupports)) {
    await writeJson(SUPPORTS_KEY, INITIAL_SUPPORTS);
  } else {
    const mergedSupports = mergeById(existingSupports, INITIAL_SUPPORTS);
    if (mergedSupports.length !== existingSupports.length) {
      await writeJson(SUPPORTS_KEY, mergedSupports);
    }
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

export async function rejectSupportRecord(supportId, wishId) {
  const supports = await fetchAllSupports();
  const nextSupports = supports.map((s) =>
    s.id === supportId ? { ...s, status: 'rejected' } : s
  );
  await writeJson(SUPPORTS_KEY, nextSupports);

  if (wishId) {
    const wishes = await fetchAllWishes();
    const nextWishes = wishes.map((w) => (w.id === wishId ? { ...w, status: 'open' } : w));
    await writeJson(WISHES_KEY, nextWishes);
  }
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
