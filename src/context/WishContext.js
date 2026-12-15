// W3 (Context API, useEffect), W7 (expo-sqlite) & W9 (expo-notifications)
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_SUPPORTS, INITIAL_WISHES } from '../data/mockData';
import { WISH_STATUS } from '../constants/options';
import {
  notifySupportApproved,
  notifyWishFulfilled,
  requestNotificationPermissions,
} from '../services/notificationService';
import {
  fetchAllSupports,
  fetchAllWishes,
  fulfillWishRecord,
  initDatabase,
  insertSupportRecord,
  insertWishRecord,
  rejectSupportRecord,
  updateSupportStatusRecord,
  updateWishStatusRecord,
} from '../database/db';

const WishContext = createContext(null);

export function WishProvider({ children }) {
  const [wishes, setWishes] = useState(INITIAL_WISHES);
  const [supports, setSupports] = useState(INITIAL_SUPPORTS);
  const [dbReady, setDbReady] = useState(false);
  const [dbError, setDbError] = useState(null);

  const reloadData = useCallback(async () => {
    try {
      setDbError(null);
      await initDatabase();
      const [storedWishes, storedSupports] = await Promise.all([
        fetchAllWishes(),
        fetchAllSupports(),
      ]);
      setWishes(storedWishes);
      setSupports(storedSupports);
    } catch (err) {
      console.warn('SQLite başlatma hatası, varsayılan veriler kullanılıyor:', err);
      setDbError('Yerel veritabanı okunamadı; geçici örnek veriler gösteriliyor.');
    } finally {
      setDbReady(true);
    }
  }, []);

  useEffect(() => {
    reloadData();
    requestNotificationPermissions();
  }, [reloadData]);

  const addWish = async ({
    title,
    description,
    childAlias,
    childAge,
    dreamType,
    supportType,
    city,
    officer,
    photoUri = '',
  }) => {
    const newWish = {
      id: `w-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      childAlias: `${childAlias.trim()} (${childAge} yaş)`,
      childAge: Number(childAge),
      dreamType,
      supportType,
      city: city.trim(),
      institution: officer?.institution || 'Çocuk Evi',
      officerId: officer?.id || 'u-officer-1',
      status: WISH_STATUS.PENDING_APPROVAL,
      createdAt: new Date().toISOString().slice(0, 10),
      thankYouNote: '',
      photoUri: photoUri || '',
    };

    setWishes((prev) => [newWish, ...prev]);
    try {
      await insertWishRecord(newWish);
    } catch (err) {
      console.warn('Hayal SQLite kaydı başarısız:', err);
    }
    return newWish;
  };

  const approveWish = async (wishId) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === wishId ? { ...w, status: WISH_STATUS.OPEN } : w))
    );
    try {
      await updateWishStatusRecord(wishId, WISH_STATUS.OPEN);
    } catch (err) {
      console.warn('Hayal onay güncellemesi başarısız:', err);
    }
  };

  const rejectWish = async (wishId) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === wishId ? { ...w, status: WISH_STATUS.REJECTED } : w))
    );
    try {
      await updateWishStatusRecord(wishId, WISH_STATUS.REJECTED);
    } catch (err) {
      console.warn('Hayal red güncellemesi başarısız:', err);
    }
  };

  const pledgeSupport = async ({ wishId, volunteer, message, contactNote }) => {
    const newSupport = {
      id: `s-${Date.now()}`,
      wishId,
      volunteerId: volunteer.id,
      volunteerName: volunteer.name,
      message: message.trim(),
      contactNote: contactNote.trim(),
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setSupports((prev) => [newSupport, ...prev]);
    setWishes((prev) =>
      prev.map((w) => (w.id === wishId ? { ...w, status: WISH_STATUS.CLAIMED } : w))
    );

    try {
      await insertSupportRecord(newSupport);
      await updateWishStatusRecord(wishId, WISH_STATUS.CLAIMED);
    } catch (err) {
      console.warn('Destek SQLite kaydı başarısız:', err);
    }
    return newSupport;
  };

  const approveSupport = async (supportId) => {
    const targetSupport = supports.find((s) => s.id === supportId);
    const targetWish = wishes.find((w) => w.id === targetSupport?.wishId);

    setSupports((prev) =>
      prev.map((s) => (s.id === supportId ? { ...s, status: 'approved' } : s))
    );
    try {
      await updateSupportStatusRecord(supportId, 'approved');
    } catch (err) {
      console.warn('Destek onay güncellemesi başarısız:', err);
    }

    if (targetWish?.title) {
      notifySupportApproved(targetWish.title);
    }
  };

  const rejectSupport = async (supportId) => {
    const targetSupport = supports.find((s) => s.id === supportId);
    const wishId = targetSupport?.wishId;

    setSupports((prev) =>
      prev.map((s) => (s.id === supportId ? { ...s, status: 'rejected' } : s))
    );
    if (wishId) {
      setWishes((prev) =>
        prev.map((w) => (w.id === wishId ? { ...w, status: WISH_STATUS.OPEN } : w))
      );
    }
    try {
      await rejectSupportRecord(supportId, wishId);
    } catch (err) {
      console.warn('Destek red güncellemesi başarısız:', err);
    }
  };

  const markWishFulfilled = async (wishId, thankYouNote = '', thankYouPhotoUri = '') => {
    const targetWish = wishes.find((w) => w.id === wishId);
    const finalNote =
      thankYouNote.trim() || 'Desteğiniz sayesinde bir çocuğun hayali gerçek oldu!';

    setWishes((prev) =>
      prev.map((w) =>
        w.id === wishId
          ? {
              ...w,
              status: WISH_STATUS.FULFILLED,
              thankYouNote: finalNote,
              photoUri: thankYouPhotoUri || w.photoUri || '',
            }
          : w
      )
    );
    setSupports((prev) =>
      prev.map((s) => (s.wishId === wishId ? { ...s, status: 'completed' } : s))
    );

    try {
      await fulfillWishRecord(wishId, finalNote, thankYouPhotoUri);
    } catch (err) {
      console.warn('Hayal gerçekleşti güncellemesi başarısız:', err);
    }

    if (targetWish?.title) {
      notifyWishFulfilled(targetWish.title);
    }
  };

  return (
    <WishContext.Provider
      value={{
        wishes,
        supports,
        dbReady,
        dbError,
        reloadData,
        addWish,
        approveWish,
        rejectWish,
        pledgeSupport,
        approveSupport,
        rejectSupport,
        markWishFulfilled,
      }}
    >
      {children}
    </WishContext.Provider>
  );
}

export function useWishes() {
  const context = useContext(WishContext);
  if (!context) {
    throw new Error('useWishes must be used inside WishProvider');
  }
  return context;
}
