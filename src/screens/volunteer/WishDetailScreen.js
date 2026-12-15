// W3 (Forms, Validation, Conditional Rendering), W6 (ScrollView, Alert), W8 (API, ActivityIndicator, Error Handling)
import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { getStatusMeta, WISH_STATUS } from '../../constants/options';
import { useAuth } from '../../context/AuthContext';
import { useWishes } from '../../context/WishContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { validateSupportFormFields } from '../../utils/validators';
import { fetchCityInfo } from '../../services/locationApi';
import Badge from '../../components/Badge';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import EmptyState from '../../components/EmptyState';
import StatusBanner from '../../components/StatusBanner';

export default function WishDetailScreen({ route, navigation }) {
  const { wishId } = route.params;
  const { user } = useAuth();
  const { wishes, pledgeSupport } = useWishes();
  const { colors, isDark } = useTheme();
  const styles = useThemedStyles(createStyles);

  const [message, setMessage] = useState('');
  const [contactNote, setContactNote] = useState(user?.email || '');
  const [fieldErrors, setFieldErrors] = useState({});

  const [cityInfo, setCityInfo] = useState(null);
  const [cityLoading, setCityLoading] = useState(false);
  const [cityError, setCityError] = useState(null);

  const wish = wishes.find((w) => w.id === wishId);

  const loadCityInfo = useCallback(async () => {
    if (!wish?.city) {
      return;
    }
    setCityLoading(true);
    setCityError(null);
    try {
      const info = await fetchCityInfo(wish.city);
      setCityInfo(info);
    } catch (err) {
      setCityError({
        message: err.message || 'Konum bilgisi alınamadı.',
        isOffline: Boolean(err.isOffline),
      });
    } finally {
      setCityLoading(false);
    }
  }, [wish?.city]);

  useEffect(() => {
    loadCityInfo();
  }, [loadCityInfo]);

  if (!wish) {
    return (
      <View style={styles.center}>
        <EmptyState
          icon="alert-circle-outline"
          title="Hayal kaydı bulunamadı"
          subtitle="Bu kayıt silinmiş veya artık yayında değil olabilir."
          actionLabel="Geri Dön"
          onAction={() => navigation.goBack()}
        />
      </View>
    );
  }

  const statusInfo = getStatusMeta(wish.status, isDark);
  const isOpen = wish.status === WISH_STATUS.OPEN;

  const clearFieldError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmitSupport = () => {
    const errors = validateSupportFormFields({ message, contactNote });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      Alert.alert('Eksik Bilgi', 'Lütfen işaretli alanları doldurun.');
      return;
    }

    setFieldErrors({});
    pledgeSupport({
      wishId: wish.id,
      volunteer: user,
      message,
      contactNote,
    });

    Alert.alert(
      'Destek Talebiniz Alındı',
      'Kurum yetkilisi talebinizi inceleyip sizinle iletişime geçecektir.',
      [{ text: 'Tamam', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {wish.photoUri ? (
            <Image source={{ uri: wish.photoUri }} style={styles.wishPhoto} resizeMode="cover" />
          ) : null}
          <Badge label={statusInfo.label} color={statusInfo.color} bg={statusInfo.bg} />
          <Text style={styles.title}>{wish.title}</Text>
          <Text style={styles.description}>{wish.description}</Text>

          <View style={styles.metaGrid}>
            <View style={styles.metaRowItem}>
              <Ionicons name="person-outline" size={16} color={colors.primary} />
              <Text style={styles.metaLabel}>Çocuk</Text>
              <Text style={styles.metaValue}>{wish.childAlias}</Text>
            </View>
            <View style={styles.metaRowItem}>
              <Ionicons name="business-outline" size={16} color={colors.primary} />
              <Text style={styles.metaLabel}>Kurum</Text>
              <Text style={styles.metaValue}>{wish.institution}</Text>
            </View>
            <View style={styles.metaRowItem}>
              <Ionicons name="location-outline" size={16} color={colors.primary} />
              <Text style={styles.metaLabel}>Şehir</Text>
              <Text style={styles.metaValue}>{wish.city}</Text>
            </View>
            <View style={styles.metaRowItem}>
              <Ionicons name="sparkles-outline" size={16} color={colors.primary} />
              <Text style={styles.metaLabel}>Tür</Text>
              <Text style={styles.metaValue}>
                {wish.dreamType === 'item' ? 'Eşya Hayali' : 'Deneyim Hayali'}
              </Text>
            </View>
            <View style={styles.metaRowItem}>
              <Ionicons name="heart-outline" size={16} color={colors.primary} />
              <Text style={styles.metaLabel}>Destek</Text>
              <Text style={styles.metaValue}>
                {wish.supportType === 'material' ? 'Maddi Destek' : 'Manevi Destek'}
              </Text>
            </View>
          </View>
        </View>

      <View style={styles.locationCard}>
        <View style={styles.locationHeader}>
          <Ionicons name="map-outline" size={18} color={colors.primary} />
          <Text style={styles.locationTitle}>Şehir ve Konum Özeti</Text>
        </View>

        {cityLoading ? (
          <View style={styles.loadingRow}>
            <ActivityIndicator size="small" color={colors.primary} />
            <Text style={styles.loadingText}>{wish.city} konum bilgileri alınıyor...</Text>
          </View>
        ) : cityError ? (
          <StatusBanner
            variant={cityError.isOffline ? 'offline' : 'error'}
            title={cityError.isOffline ? 'Çevrimdışı Mod' : 'Konum Bilgisi Alınamadı'}
            message={cityError.message}
            onRetry={loadCityInfo}
            style={{ marginBottom: 0, marginTop: 6 }}
          />
        ) : cityInfo ? (
          <View style={styles.locationDetails}>
            <Text style={styles.locationText}>
              Konum: {cityInfo.name}
              {cityInfo.admin1 && cityInfo.admin1 !== cityInfo.name ? `, ${cityInfo.admin1}` : ''} (
              {cityInfo.country})
            </Text>
            <Text style={styles.locationSubtext}>
              Koordinat: {cityInfo.latitude.toFixed(3)}°K, {cityInfo.longitude.toFixed(3)}°D
              {cityInfo.population
                ? ` • Nüfus: ~${cityInfo.population.toLocaleString('tr-TR')}`
                : ''}
            </Text>
          </View>
        ) : (
          <Text style={styles.loadingText}>
            {wish.city} için ek konum detayı bulunamadı.
          </Text>
        )}
      </View>

      {wish.thankYouNote ? (
        <View style={styles.thankYouBox}>
          <Text style={styles.thankYouTitle}>Kurumdan Teşekkür Notu</Text>
          <Text style={styles.thankYouText}>{wish.thankYouNote}</Text>
        </View>
      ) : null}

      {isOpen ? (
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Bu Hayali Üstlen</Text>
          <Text style={styles.formSubtitle}>
            Nasıl destek olabileceğinizi yazın. Bilgileriniz yalnızca kurum yetkilisiyle paylaşılır.
          </Text>

          <AppInput
            label="Destek Notunuz"
            value={message}
            onChangeText={(val) => {
              setMessage(val);
              clearFieldError('message');
            }}
            placeholder="Örn: Bisikleti ve kaskı hafta sonu kuruma ulaştırabilirim."
            multiline
            error={fieldErrors.message}
          />

          <AppInput
            label="İletişim Bilginiz (E-posta veya Telefon)"
            value={contactNote}
            onChangeText={(val) => {
              setContactNote(val);
              clearFieldError('contactNote');
            }}
            placeholder="Örn: gonullu@ornek.com"
            error={fieldErrors.contactNote}
          />

          <AppButton title="Destek Teklifi Gönder" onPress={handleSubmitSupport} />
        </View>
      ) : (
        <View style={styles.closedBox}>
          <Text style={styles.closedText}>
            {wish.status === WISH_STATUS.FULFILLED
              ? 'Bu hayal gönüllü desteğiyle gerçekleşti.'
              : 'Bu hayal şu an bir gönüllü tarafından üstlenildi.'}
          </Text>
        </View>
      )}
    </ScrollView>
    </KeyboardAvoidingView>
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
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.md + 2,
      borderWidth: 1,
      borderColor: colors.borderLight,
      marginBottom: SPACING.md,
      ...SHADOWS.sm,
    },
    wishPhoto: {
      width: '100%',
      height: 190,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.sm,
      backgroundColor: colors.border,
    },
    title: {
      fontSize: 21,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginTop: SPACING.sm,
      marginBottom: SPACING.sm,
    },
    description: {
      fontSize: 15,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 23,
      marginBottom: SPACING.md,
    },
    metaGrid: {
      borderTopWidth: 1,
      borderTopColor: colors.borderLight,
      paddingTop: SPACING.md - 2,
      gap: 10,
    },
    metaRowItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
    },
    metaLabel: {
      width: 56,
      fontSize: 13,
      fontFamily: FONTS.semiBold,
      color: colors.textSecondary,
    },
    metaValue: {
      flex: 1,
      fontSize: 13.5,
      fontFamily: FONTS.medium,
      color: colors.text,
      textAlign: 'right',
    },
    locationCard: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.md,
      borderWidth: 1,
      borderColor: colors.borderLight,
      marginBottom: SPACING.md,
      ...SHADOWS.sm,
    },
    locationHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginBottom: 6,
    },
    locationTitle: {
      fontSize: 14,
      fontFamily: FONTS.bold,
      color: colors.primary,
    },
    loadingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingVertical: 4,
    },
    loadingText: {
      fontSize: 13,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
    },
    locationDetails: {
      gap: 4,
    },
    locationText: {
      fontSize: 14,
      fontFamily: FONTS.semiBold,
      color: colors.text,
    },
    locationSubtext: {
      fontSize: 13,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
    },
    thankYouBox: {
      backgroundColor: colors.successBg,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.md,
    },
    thankYouTitle: {
      fontSize: 14,
      fontFamily: FONTS.bold,
      color: colors.success,
      marginBottom: 4,
    },
    thankYouText: {
      fontSize: 14,
      fontFamily: FONTS.regular,
      color: colors.text,
      lineHeight: 20,
    },
    formCard: {
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.md + 2,
      borderWidth: 1,
      borderColor: colors.borderLight,
      ...SHADOWS.sm,
    },
    formTitle: {
      fontSize: 17,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginBottom: 4,
    },
    formSubtitle: {
      fontSize: 13,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      marginBottom: SPACING.md,
      lineHeight: 19,
    },
    closedBox: {
      backgroundColor: colors.primaryLight,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
    },
    closedText: {
      fontSize: 14,
      fontFamily: FONTS.semiBold,
      color: colors.primaryDark,
      textAlign: 'center',
    },
  });
