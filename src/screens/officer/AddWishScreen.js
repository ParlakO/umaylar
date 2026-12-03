// W3 (Controlled Forms & Validation) & W6 (ScrollView, TextInput, TouchableOpacity)
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { useWishes } from '../../context/WishContext';
import { validateWishForm } from '../../utils/validators';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

export default function AddWishScreen({ navigation }) {
  const { user } = useAuth();
  const { addWish } = useWishes();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [childAlias, setChildAlias] = useState('');
  const [childAge, setChildAge] = useState('');
  const [city, setCity] = useState(user?.city || '');
  const [dreamType, setDreamType] = useState('item');
  const [supportType, setSupportType] = useState('material');

  const handleSave = () => {
    const error = validateWishForm({ title, description, childAlias, childAge, city });
    if (error) {
      Alert.alert('Eksik veya Hatalı Bilgi', error);
      return;
    }

    addWish({
      title,
      description,
      childAlias,
      childAge,
      dreamType,
      supportType,
      city,
      officer: user,
    });

    setTitle('');
    setDescription('');
    setChildAlias('');
    setChildAge('');

    Alert.alert(
      'Hayal Kaydedildi',
      'Yeni hayal admin onayına gönderildi. Onaylandığında gönüllüler görebilecektir.',
      [{ text: 'Tamam', onPress: () => navigation.navigate('Kurum Hayalleri') }]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.privacyBanner}>
        <Text style={styles.privacyText}>
          Gizlilik Hatırlatması: Çocuğun tam adını yazmayın; yalnızca baş harf veya takma ad kullanın.
        </Text>
      </View>

      <AppInput
        label="Hayal Başlığı"
        value={title}
        onChangeText={setTitle}
        placeholder="Örn: Tiyatro Oyunu İzlemek"
      />

      <AppInput
        label="Hayal Açıklaması"
        value={description}
        onChangeText={setDescription}
        placeholder="Çocuğun hayalini kısa ve anlaşılır şekilde anlatın..."
        multiline
      />

      <View style={styles.row}>
        <AppInput
          label="Baş Harf / Takma Ad"
          value={childAlias}
          onChangeText={setChildAlias}
          placeholder="Örn: A."
          style={{ flex: 1, marginRight: 8 }}
        />
        <AppInput
          label="Yaş"
          value={childAge}
          onChangeText={setChildAge}
          placeholder="Örn: 8"
          keyboardType="numeric"
          style={{ width: 100 }}
        />
      </View>

      <AppInput
        label="Şehir"
        value={city}
        onChangeText={setCity}
        placeholder="Örn: Ankara"
      />

      <Text style={styles.selectorLabel}>Hayal Türü</Text>
      <View style={styles.selectorRow}>
        {[
          { key: 'item', label: 'Eşya Hayali' },
          { key: 'experience', label: 'Deneyim Hayali' },
        ].map((opt) => (
          <TouchableOpacity
            key={opt.key}
            onPress={() => setDreamType(opt.key)}
            style={[styles.optionBtn, dreamType === opt.key && styles.optionBtnActive]}
          >
            <Text style={[styles.optionText, dreamType === opt.key && styles.optionTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.selectorLabel}>Destek Türü</Text>
      <View style={styles.selectorRow}>
        {[
          { key: 'material', label: 'Maddi Destek' },
          { key: 'moral', label: 'Manevi Destek' },
        ].map((opt) => (
          <TouchableOpacity
            key={opt.key}
            onPress={() => setSupportType(opt.key)}
            style={[styles.optionBtn, supportType === opt.key && styles.optionBtnActive]}
          >
            <Text style={[styles.optionText, supportType === opt.key && styles.optionTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <AppButton title="Admin Onayına Gönder" onPress={handleSave} style={{ marginTop: SPACING.sm }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  privacyBanner: {
    backgroundColor: COLORS.warningBg,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
  },
  privacyText: {
    fontSize: 13,
    color: COLORS.warning,
    fontWeight: '600',
    lineHeight: 18,
  },
  row: {
    flexDirection: 'row',
  },
  selectorLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },
  selectorRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: SPACING.md,
  },
  optionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
  },
  optionBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  optionTextActive: {
    color: COLORS.white,
  },
});
