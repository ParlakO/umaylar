// W2: ES6 saf yardımcı ve doğrulama (validation) fonksiyonları

export const validateWishForm = ({ title, description, childAlias, childAge, city }) => {
  if (!title || title.trim().length < 4) {
    return 'Hayal başlığı en az 4 karakter olmalıdır.';
  }
  if (!description || description.trim().length < 10) {
    return 'Hayal açıklaması en az 10 karakter olmalıdır.';
  }
  if (!childAlias || childAlias.trim().length < 1) {
    return 'Gizlilik için çocuğa ait kısa bir takma ad veya baş harf girin.';
  }
  const ageNumber = Number(childAge);
  if (!childAge || Number.isNaN(ageNumber) || ageNumber < 1 || ageNumber > 18) {
    return 'Yaş 1 ile 18 arasında geçerli bir sayı olmalıdır.';
  }
  if (!city || city.trim().length < 2) {
    return 'Lütfen şehir bilgisini girin.';
  }
  return null;
};

export const validateSupportForm = ({ message, contactNote }) => {
  if (!message || message.trim().length < 8) {
    return 'Lütfen nasıl destek olabileceğinize dair kısa bir not yazın (en az 8 karakter).';
  }
  if (!contactNote || contactNote.trim().length < 5) {
    return 'Yetkilinin size ulaşabilmesi için iletişim bilgisi (telefon veya e-posta) girin.';
  }
  return null;
};

// W2: Array filter & map ile hayal filtreleme
export const filterWishes = (wishes, { dreamType = 'all', supportType = 'all', query = '' }) => {
  const normalizedQuery = query.trim().toLowerCase();

  return wishes.filter((wish) => {
    const matchesDream = dreamType === 'all' || wish.dreamType === dreamType;
    const matchesSupport = supportType === 'all' || wish.supportType === supportType;
    const matchesQuery =
      !normalizedQuery ||
      wish.title.toLowerCase().includes(normalizedQuery) ||
      wish.city.toLowerCase().includes(normalizedQuery) ||
      wish.description.toLowerCase().includes(normalizedQuery);

    return matchesDream && matchesSupport && matchesQuery;
  });
};
