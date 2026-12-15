// W3 (Controlled Forms & Validation), W6 (ScrollView, TextInput), W8 (API, ActivityIndicator, Error/Offline Handling)
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SPACING } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { useWishes } from '../../context/WishContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { validateWishFormFields } from '../../utils/validators';
import { fetchTurkishCities } from '../../services/locationApi';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import StatusBanner from '../../components/StatusBanner';
import CameraCaptureModal from '../../components/CameraCaptureModal';

export default function AddWishScreen({ navigation }) {
  const { user } = useAuth();
  const { addWish } = useWishes();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [childAlias, setChildAlias] = useState('');
  const [childAge, setChildAge] = useState('');
  const [city, setCity] = useState(user?.city || '');
  const [dreamType, setDreamType] = useState('item');
  const [supportType, setSupportType] = useState('material');
  const [photoUri, setPhotoUri] = useState('');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const [cities, setCities] = useState([]);
  const [citiesLoading, setCitiesLoading] = useState(true);
  const [citiesError, setCitiesError] = useState(null);

  const loadCities = useCallback(async () => {
    setCitiesLoading(true);
    setCitiesError(null);
    try {
      const list = await fetchTurkishCities();
      setCities(list);
    } catch (err) {
      setCitiesError({
        message: err.message || 'Şehir listesi yüklenemedi.',
        isOffline: Boolean(err.isOffline),
      });
    } finally {
      setCitiesLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCities();
  }, [loadCities]);

  const filteredCities = useMemo(() => {
    const q = city.trim().toLocaleLowerCase('tr');
    if (!q) {
      return cities.slice(0, 12);
    }
    return cities
      .filter((item) => item.name.toLocaleLowerCase('tr').includes(q))
      .slice(0, 12);
  }, [cities, city]);

  const clearFieldError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSave = () => {
    const errors = validateWishFormFields({ title, description, childAlias, childAge, city });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      Alert.alert(
        'Eksik veya Hatalı Bilgi',
        'Lütfen kırmızıyla işaretlenen alanları kontrol edin.'
      );
      return;
    }

    setFieldErrors({});
    addWish({
      title,
      description,
      childAlias,
      childAge,
      dreamType,
      supportType,
      city,
      officer: user,
      photoUri,
    });

    setTitle('');
    setDescription('');
    setChildAlias('');
    setChildAge('');
    setPhotoUri('');

    Alert.alert(
      'Hayal Kaydedildi',
      'Yeni hayal admin onayına gönderildi. Onaylandığında gönüllüler görebilecektir.',
      [{ text: 'Tamam', onPress: () => navigation.navigate('Kurum Hayalleri') }]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.privacyBanner}>
        <Text style={styles.privacyText}>
          Gizlilik Hatırlatması: Çocuğun tam adını yazmayın; yalnızca baş harf veya takma ad kullanın.
        </Text>
      </View>

      <AppInput
        label="Hayal Başlığı"
        value={title}
        onChangeText={(val) => {
          setTitle(val);
          clearFieldError('title');
        }}
        placeholder="Örn: Tiyatro Oyunu İzlemek"
        error={fieldErrors.title}
      />

      <AppInput
        label="Hayal Açıklaması"
        value={description}
        onChangeText={(val) => {
          setDescription(val);
          clearFieldError('description');
        }}
        placeholder="Çocuğun hayalini kısa ve anlaşılır şekilde anlatın..."
        multiline
        error={fieldErrors.description}
      />

      <View style={styles.row}>
        <AppInput
          label="Baş Harf / Takma Ad"
          value={childAlias}
          onChangeText={(val) => {
            setChildAlias(val);
            clearFieldError('childAlias');
          }}
          placeholder="Örn: A."
          error={fieldErrors.childAlias}
          style={{ flex: 1, marginRight: 8 }}
        />
        <AppInput
          label="Yaş"
          value={childAge}
          onChangeText={(val) => {
            setChildAge(val);
            clearFieldError('childAge');
          }}
          placeholder="Örn: 8"
          keyboardType="numeric"
          error={fieldErrors.childAge}
          style={{ width: 110 }}
        />
      </View>

      <AppInput
        label="Şehir"
        value={city}
        onChangeText={(val) => {
          setCity(val);
          clearFieldError('city');
        }}
        placeholder="Örn: Ankara"
        error={fieldErrors.city}
        helperText="Aşağıdaki listeden seçebilir veya şehir adını yazabilirsiniz."
        style={{ marginBottom: SPACING.sm }}
      />

      <View style={styles.cityApiBox}>
        <View style={styles.cityApiHeader}>
          <View style={styles.cityApiTitleRow}>
            <Ionicons name="location-outline" size={16} color={colors.primary} />
            <Text style={styles.cityApiTitle}>Şehir Önerileri (Canlı API)</Text>
          </View>
          {citiesLoading ? <ActivityIndicator size="small" color={colors.primary} /> : null}
        </View>

        {citiesLoading ? (
          <Text style={styles.loadingText}>Türkiye şehir listesi yükleniyor...</Text>
        ) : citiesError ? (
          <StatusBanner
            variant={citiesError.isOffline ? 'offline' : 'error'}
            title={citiesError.isOffline ? 'İnternet Bağlantısı Yok' : 'Şehir Listesi Alınamadı'}
            message={`${citiesError.message} Şehir adını yukarıya manuel olarak yazmaya devam edebilirsiniz.`}
            onRetry={loadCities}
            style={{ marginBottom: 0, marginTop: 4 }}
          />
        ) : filteredCities.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cityChips}
          >
            {filteredCities.map((item) => {
              const selected =
                city.trim().toLocaleLowerCase('tr') === item.name.toLocaleLowerCase('tr');
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => {
                    setCity(item.name);
                    clearFieldError('city');
                  }}
                  style={[styles.cityChip, selected && styles.cityChipActive]}
                >
                  <Text style={[styles.cityChipText, selected && styles.cityChipTextActive]}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        ) : (
          <Text style={styles.loadingText}>
            Aramanızla eşleşen şehir bulunamadı. Farklı bir yazım deneyebilirsiniz.
          </Text>
        )}
      </View>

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

      <Text style={styles.selectorLabel}>Hayal Görseli (İsteğe Bağlı)</Text>
      <View style={styles.photoBox}>
        {photoUri ? (
          <View>
            <Image source={{ uri: photoUri }} style={styles.photoPreview} resizeMode="cover" />
            <View style={styles.photoActions}>
              <AppButton
                title="Yeniden Çek"
                variant="outline"
                onPress={() => setCameraOpen(true)}
                style={{ flex: 1, paddingVertical: 10 }}
              />
              <AppButton
                title="Kaldır"
                variant="danger"
                onPress={() => setPhotoUri('')}
                style={{ flex: 1, paddingVertical: 10 }}
              />
            </View>
          </View>
        ) : (
          <AppButton
            title="Kamera ile Eşya / Çizim Fotoğrafı Çek"
            variant="outline"
            onPress={() => setCameraOpen(true)}
          />
        )}
      </View>

      <AppButton title="Admin Onayına Gönder" onPress={handleSave} style={{ marginTop: SPACING.sm }} />

      <CameraCaptureModal
        visible={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={(uri) => setPhotoUri(uri)}
      />
    </ScrollView>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: SPACING.md,
      paddingBottom: SPACING.xl,
    },
    privacyBanner: {
      backgroundColor: colors.warningBg,
      borderRadius: RADIUS.md,
      padding: SPACING.sm,
      marginBottom: SPACING.md,
    },
    privacyText: {
      fontSize: 13,
      fontFamily: FONTS.semiBold,
      color: colors.warning,
      lineHeight: 18,
    },
    row: {
      flexDirection: 'row',
    },
    cityApiBox: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.sm + 2,
      marginBottom: SPACING.md,
    },
    cityApiHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 6,
    },
    cityApiTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    cityApiTitle: {
      fontSize: 12,
      fontFamily: FONTS.bold,
      color: colors.primary,
    },
    loadingText: {
      fontSize: 12,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
    },
    cityChips: {
      gap: 8,
      paddingVertical: 2,
    },
    cityChip: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: RADIUS.full,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
    },
    cityChipActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    cityChipText: {
      fontSize: 13,
      fontFamily: FONTS.semiBold,
      color: colors.text,
    },
    cityChipTextActive: {
      color: colors.white,
    },
    selectorLabel: {
      fontSize: 14,
      fontFamily: FONTS.semiBold,
      color: colors.text,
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
      borderColor: colors.border,
      backgroundColor: colors.surface,
      alignItems: 'center',
    },
    optionBtnActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    optionText: {
      fontSize: 14,
      fontFamily: FONTS.semiBold,
      color: colors.textSecondary,
    },
    optionTextActive: {
      color: colors.white,
    },
    photoBox: {
      marginBottom: SPACING.md,
    },
    photoPreview: {
      width: '100%',
      height: 160,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.sm,
      backgroundColor: colors.border,
    },
    photoActions: {
      flexDirection: 'row',
      gap: 8,
    },
  });
