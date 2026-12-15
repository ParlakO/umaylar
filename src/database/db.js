// W7 (Local Database - expo-sqlite) - İlişkisel tablo şeması, seed ve CRUD yardımcıları
import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { DEMO_USERS, INITIAL_SUPPORTS, INITIAL_WISHES } from '../data/mockData';

let dbInstance = null;

async function getDb() {
  if (Platform.OS === 'web') {
    return null;
  }
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync('umaylar.db');
  }
  return dbInstance;
}

// Tablo satırını uygulama içi camelCase nesnesine dönüştürür
function mapWishRow(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    childAlias: row.child_alias,
    childAge: row.child_age,
    dreamType: row.dream_type,
    supportType: row.support_type,
    city: row.city,
    institution: row.institution,
    officerId: row.officer_id,
    status: row.status,
    createdAt: row.created_at,
    thankYouNote: row.thank_you_note || '',
    photoUri: row.photo_uri || '',
  };
}

function mapSupportRow(row) {
  return {
    id: row.id,
    wishId: row.wish_id,
    volunteerId: row.volunteer_id,
    volunteerName: row.volunteer_name,
    message: row.message,
    contactNote: row.contact_note,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function initDatabase() {
  const db = await getDb();
  if (!db) return false;

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      role TEXT NOT NULL,
      institution TEXT,
      city TEXT
    );

    CREATE TABLE IF NOT EXISTS wishes (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      child_alias TEXT NOT NULL,
      child_age INTEGER NOT NULL,
      dream_type TEXT NOT NULL,
      support_type TEXT NOT NULL,
      city TEXT NOT NULL,
      institution TEXT NOT NULL,
      officer_id TEXT NOT NULL,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL,
      thank_you_note TEXT DEFAULT '',
      photo_uri TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS supports (
      id TEXT PRIMARY KEY NOT NULL,
      wish_id TEXT NOT NULL,
      volunteer_id TEXT NOT NULL,
      volunteer_name TEXT NOT NULL,
      message TEXT NOT NULL,
      contact_note TEXT NOT NULL,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (wish_id) REFERENCES wishes(id) ON DELETE CASCADE
    );
  `);

  // Mevcut veritabanı için photo_uri sütunu migration (W9)
  try {
    await db.execAsync("ALTER TABLE wishes ADD COLUMN photo_uri TEXT DEFAULT '';");
  } catch {
    // Sütun zaten varsa yoksay
  }

  // Eksik başlangıç (seed) kayıtlarını mevcut kullanıcı verilerini silmeden ekle
  for (const user of DEMO_USERS) {
    await db.runAsync(
      'INSERT OR IGNORE INTO users (id, name, email, role, institution, city) VALUES (?, ?, ?, ?, ?, ?);',
      [user.id, user.name, user.email, user.role, user.institution || '', user.city || '']
    );
    await db.runAsync(
      'UPDATE users SET institution = ?, city = ? WHERE id = ?;',
      [user.institution || '', user.city || '', user.id]
    );
  }

  for (const wish of INITIAL_WISHES) {
    await db.runAsync(
      `INSERT OR IGNORE INTO wishes
        (id, title, description, child_alias, child_age, dream_type, support_type, city, institution, officer_id, status, created_at, thank_you_note)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        wish.id,
        wish.title,
        wish.description,
        wish.childAlias,
        wish.childAge,
        wish.dreamType,
        wish.supportType,
        wish.city,
        wish.institution,
        wish.officerId,
        wish.status,
        wish.createdAt,
        wish.thankYouNote || '',
      ]
    );
    // Gerçek Çocuk Evleri Sitesi isimlerini mevcut seed kayıtlarında da güncelle
    await db.runAsync(
      'UPDATE wishes SET institution = ? WHERE id = ?;',
      [wish.institution, wish.id]
    );
  }

  for (const sup of INITIAL_SUPPORTS) {
    await db.runAsync(
      `INSERT OR IGNORE INTO supports
        (id, wish_id, volunteer_id, volunteer_name, message, contact_note, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        sup.id,
        sup.wishId,
        sup.volunteerId,
        sup.volunteerName,
        sup.message,
        sup.contactNote,
        sup.status,
        sup.createdAt,
      ]
    );
  }

  return true;
}

export async function fetchAllWishes() {
  const db = await getDb();
  if (!db) return INITIAL_WISHES;

  const rows = await db.getAllAsync('SELECT * FROM wishes ORDER BY created_at DESC, rowid DESC;');
  return rows.map(mapWishRow);
}

export async function fetchAllSupports() {
  const db = await getDb();
  if (!db) return INITIAL_SUPPORTS;

  const rows = await db.getAllAsync('SELECT * FROM supports ORDER BY created_at DESC, rowid DESC;');
  return rows.map(mapSupportRow);
}

export async function insertWishRecord(wish) {
  const db = await getDb();
  if (!db) return;

  await db.runAsync(
    `INSERT INTO wishes
      (id, title, description, child_alias, child_age, dream_type, support_type, city, institution, officer_id, status, created_at, thank_you_note, photo_uri)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      wish.id,
      wish.title,
      wish.description,
      wish.childAlias,
      wish.childAge,
      wish.dreamType,
      wish.supportType,
      wish.city,
      wish.institution,
      wish.officerId,
      wish.status,
      wish.createdAt,
      wish.thankYouNote || '',
      wish.photoUri || '',
    ]
  );
}

export async function updateWishStatusRecord(wishId, status) {
  const db = await getDb();
  if (!db) return;

  await db.runAsync('UPDATE wishes SET status = ? WHERE id = ?;', [status, wishId]);
}

export async function insertSupportRecord(support) {
  const db = await getDb();
  if (!db) return;

  await db.runAsync(
    `INSERT INTO supports
      (id, wish_id, volunteer_id, volunteer_name, message, contact_note, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      support.id,
      support.wishId,
      support.volunteerId,
      support.volunteerName,
      support.message,
      support.contactNote,
      support.status,
      support.createdAt,
    ]
  );
}

export async function updateSupportStatusRecord(supportId, status) {
  const db = await getDb();
  if (!db) return;

  await db.runAsync('UPDATE supports SET status = ? WHERE id = ?;', [status, supportId]);
}

export async function rejectSupportRecord(supportId, wishId) {
  const db = await getDb();
  if (!db) return;

  await db.runAsync('UPDATE supports SET status = ? WHERE id = ?;', ['rejected', supportId]);
  if (wishId) {
    await db.runAsync('UPDATE wishes SET status = ? WHERE id = ?;', ['open', wishId]);
  }
}

export async function fulfillWishRecord(wishId, thankYouNote, thankYouPhotoUri = '') {
  const db = await getDb();
  if (!db) return;

  if (thankYouPhotoUri) {
    await db.runAsync(
      'UPDATE wishes SET status = ?, thank_you_note = ?, photo_uri = ? WHERE id = ?;',
      ['fulfilled', thankYouNote, thankYouPhotoUri, wishId]
    );
  } else {
    await db.runAsync(
      'UPDATE wishes SET status = ?, thank_you_note = ? WHERE id = ?;',
      ['fulfilled', thankYouNote, wishId]
    );
  }
  await db.runAsync(
    'UPDATE supports SET status = ? WHERE wish_id = ?;',
    ['completed', wishId]
  );
}
