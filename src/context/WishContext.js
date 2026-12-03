// W3 (Context API, useState) - Hayal ve destek kayıtlarının merkezi state yönetimi
// Not: Faz 3'te bu işlemler expo-sqlite veritabanına bağlanacaktır (W7).
import React, { createContext, useContext, useState } from 'react';
import { INITIAL_SUPPORTS, INITIAL_WISHES } from '../data/mockData';
import { WISH_STATUS } from '../constants/options';

const WishContext = createContext(null);

export function WishProvider({ children }) {
  const [wishes, setWishes] = useState(INITIAL_WISHES);
  const [supports, setSupports] = useState(INITIAL_SUPPORTS);

  const addWish = ({ title, description, childAlias, childAge, dreamType, supportType, city, officer }) => {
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
    };
    setWishes((prev) => [newWish, ...prev]);
    return newWish;
  };

  const approveWish = (wishId) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === wishId ? { ...w, status: WISH_STATUS.OPEN } : w))
    );
  };

  const rejectWish = (wishId) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === wishId ? { ...w, status: WISH_STATUS.REJECTED } : w))
    );
  };

  const pledgeSupport = ({ wishId, volunteer, message, contactNote }) => {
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
    return newSupport;
  };

  const approveSupport = (supportId) => {
    setSupports((prev) =>
      prev.map((s) => (s.id === supportId ? { ...s, status: 'approved' } : s))
    );
  };

  const markWishFulfilled = (wishId, thankYouNote = '') => {
    setWishes((prev) =>
      prev.map((w) =>
        w.id === wishId
          ? {
              ...w,
              status: WISH_STATUS.FULFILLED,
              thankYouNote:
                thankYouNote.trim() || 'Desteğiniz sayesinde bir çocuğun hayali gerçek oldu!',
            }
          : w
      )
    );
    setSupports((prev) =>
      prev.map((s) => (s.wishId === wishId ? { ...s, status: 'completed' } : s))
    );
  };

  return (
    <WishContext.Provider
      value={{
        wishes,
        supports,
        addWish,
        approveWish,
        rejectWish,
        pledgeSupport,
        approveSupport,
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
