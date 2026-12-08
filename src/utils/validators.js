// W2 & W8: ES6 saf yardımcı ve alan bazlı doğrulama (validation) fonksiyonları

export const validateWishFormFields = ({ title, description, childAlias, childAge, city }) => {
  const errors = {};

  if (!title || title.trim().length < 4) {
    errors.title = 'Hayal başlığı en az 4 karakter olmalıdır.';
  }
  if (!description || description.trim().length < 10) {
    errors.description = 'Hayal açıklaması en az 10 karakter olmalıdır.';
  }
  if (!childAlias || childAlias.trim().length < 1) {
    errors.childAlias = 'Gizlilik için baş harf veya kısa bir takma ad girin.';
  }
  const ageNumber = Number(childAge);
  if (!childAge || Number.isNaN(ageNumber) || !Number.isInteger(ageNumber) || ageNumber < 1 || ageNumber > 18) {
    errors.childAge = 'Yaş 1–18 arası tam sayı olmalıdır.';
  }
  if (!city || city.trim().length < 2) {
    errors.city = 'Lütfen geçerli bir şehir seçin veya yazın.';
  }

  return errors;
};

export const validateWishForm = (fields) => {
  const errors = validateWishFormFields(fields);
  const firstKey = Object.keys(errors)[0];
  return firstKey ? errors[firstKey] : null;
};

export const validateSupportFormFields = ({ message, contactNote }) => {
  const errors = {};

  if (!message || message.trim().length < 8) {
    errors.message = 'Nasıl destek olabileceğinizi en az 8 karakterle açıklayın.';
  }
  if (!contactNote || contactNote.trim().length < 5) {
    errors.contactNote = 'Yetkilinin ulaşabilmesi için e-posta veya telefon bilgisi girin.';
  }

  return errors;
};

export const validateSupportForm = (fields) => {
  const errors = validateSupportFormFields(fields);
  const firstKey = Object.keys(errors)[0];
  return firstKey ? errors[firstKey] : null;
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
