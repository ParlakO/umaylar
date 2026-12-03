// W3 (Forms, Validation, Conditional Rendering) & W6 (ScrollView, Alert)
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { STATUS_META, WISH_STATUS } from '../../constants/options';
import { useAuth } from '../../context/AuthContext';
import { useWishes } from '../../context/WishContext';
import { validateSupportForm } from '../../utils/validators';
import Badge from '../../components/Badge';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

export default function WishDetailScreen({ route, navigation }) {
  const { wishId } = route.params;
  const { user } = useAuth();
  const { wishes, pledgeSupport } = useWishes();

  const [message, setMessage] = useState('');
  const [contactNote, setContactNote] = useState(user?.email || '');

  const wish = wishes.find((w) => w.id === wishId);

  if (!wish) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Hayal kaydı bulunamadı.</Text>
      </View>
    );
  }

  const statusInfo = STATUS_META[wish.status] || STATUS_META.open;
  const isOpen = wish.status === WISH_STATUS.OPEN;

  const handleSubmitSupport = () => {
    const error = validateSupportForm({ message, contactNote });
    if (error) {
      Alert.alert('Eksik Bilgi', error);
      return;
    }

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
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Badge label={statusInfo.label} color={statusInfo.color} bg={statusInfo.bg} />
        <Text style={styles.title}>{wish.title}</Text>
        <Text style={styles.description}>{wish.description}</Text>

        <View style={styles.metaGrid}>
          <Text style={styles.metaItem}>Çocuk: {wish.childAlias}</Text>
          <Text style={styles.metaItem}>Kurum: {wish.institution}</Text>
          <Text style={styles.metaItem}>Şehir: {wish.city}</Text>
          <Text style={styles.metaItem}>
            Tür: {wish.dreamType === 'item' ? 'Eşya Hayali' : 'Deneyim Hayali'}
          </Text>
          <Text style={styles.metaItem}>
            Destek: {wish.supportType === 'material' ? 'Maddi Destek' : 'Manevi Destek'}
          </Text>
        </View>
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
            onChangeText={setMessage}
            placeholder="Örn: Bisikleti ve kaskı hafta sonu kuruma ulaştırabilirim."
            multiline
          />

          <AppInput
            label="İletişim Bilginiz (E-posta veya Telefon)"
            value={contactNote}
            onChangeText={setContactNote}
            placeholder="Örn: gonullu@ornek.com"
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
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  notFound: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  metaGrid: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    gap: 6,
  },
  metaItem: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  thankYouBox: {
    backgroundColor: COLORS.successBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  thankYouTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.success,
    marginBottom: 4,
  },
  thankYouText: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  formTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  formSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    lineHeight: 19,
  },
  closedBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  },
  closedText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
});
