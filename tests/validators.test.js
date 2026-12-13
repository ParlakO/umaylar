import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateWishForm,
  validateWishFormFields,
  validateSupportForm,
  validateSupportFormFields,
  filterWishes,
} from '../src/utils/validators.js';

const SAMPLE_WISHES = [
  {
    id: 'w-1',
    title: 'Mavi Bisiklet Hayali',
    description: 'Bahçede arkadaşlarıyla bisiklet sürmek istiyor.',
    dreamType: 'item',
    supportType: 'material',
    city: 'Ankara',
  },
  {
    id: 'w-2',
    title: 'Tiyatro Oyunu İzlemek',
    description: 'İlk kez canlı bir çocuk tiyatrosu izlemek istiyor.',
    dreamType: 'experience',
    supportType: 'moral',
    city: 'İzmir',
  },
  {
    id: 'w-3',
    title: 'Sulu Boya ve Resim Defteri',
    description: 'Resim dersleri için boya seti ve defter hayal ediyor.',
    dreamType: 'item',
    supportType: 'material',
    city: 'İstanbul',
  },
];

test('validateWishForm accepts valid input', () => {
  const err = validateWishForm({
    title: 'Bisiklet Hayali',
    description: 'Parkta arkadaşlarıyla bisiklet sürmek istiyor.',
    childAlias: 'A.',
    childAge: '9',
    city: 'Ankara',
  });
  assert.equal(err, null);
});

test('validateWishFormFields returns field-level errors for invalid input', () => {
  const errors = validateWishFormFields({
    title: 'ab',
    description: 'kısa',
    childAlias: '',
    childAge: '22',
    city: 'A',
  });

  assert.ok(errors.title);
  assert.ok(errors.description);
  assert.ok(errors.childAlias);
  assert.ok(errors.childAge);
  assert.ok(errors.city);
});

test('validateWishFormFields rejects non-integer or negative ages', () => {
  const decimalErrors = validateWishFormFields({
    title: 'Kitap Seti',
    description: 'Macera kitapları okumayı çok seviyor.',
    childAlias: 'M.',
    childAge: '8.5',
    city: 'Bursa',
  });
  assert.ok(decimalErrors.childAge);

  const zeroErrors = validateWishFormFields({
    title: 'Kitap Seti',
    description: 'Macera kitapları okumayı çok seviyor.',
    childAlias: 'M.',
    childAge: '0',
    city: 'Bursa',
  });
  assert.ok(zeroErrors.childAge);
});

test('validateSupportForm and validateSupportFormFields validate pledge inputs', () => {
  assert.equal(
    validateSupportForm({
      message: 'Hafta sonu bisikleti kuruma teslim edebilirim.',
      contactNote: 'gonullu@ornek.com',
    }),
    null
  );

  const errors = validateSupportFormFields({
    message: 'Kısa',
    contactNote: '123',
  });
  assert.ok(errors.message);
  assert.ok(errors.contactNote);
});

test('filterWishes filters by dreamType, supportType and search query', () => {
  assert.equal(filterWishes(SAMPLE_WISHES, {}).length, 3);

  const itemsOnly = filterWishes(SAMPLE_WISHES, { dreamType: 'item' });
  assert.equal(itemsOnly.length, 2);

  const moralOnly = filterWishes(SAMPLE_WISHES, { supportType: 'moral' });
  assert.deepEqual(
    moralOnly.map((w) => w.id),
    ['w-2']
  );

  const citySearch = filterWishes(SAMPLE_WISHES, { query: 'ankara' });
  assert.deepEqual(
    citySearch.map((w) => w.id),
    ['w-1']
  );

  const noMatch = filterWishes(SAMPLE_WISHES, {
    dreamType: 'experience',
    supportType: 'material',
  });
  assert.equal(noMatch.length, 0);
});
