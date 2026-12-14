// W3 (State, Conditional Rendering), W6 (FlatList, TextInput) & W9 (Kamera ile teşekkür fotoğrafı)
import React, { useState } from 'react';
import { View, Text, Image, FlatList, StyleSheet, Alert } from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { STATUS_META, WISH_STATUS } from '../../constants/options';
import { useWishes } from '../../context/WishContext';
import Badge from '../../components/Badge';
import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import EmptyState from '../../components/EmptyState';
import CameraCaptureModal from '../../components/CameraCaptureModal';

export default function OfficerWishesScreen() {
  const { wishes, supports, approveSupport, markWishFulfilled } = useWishes();
  const [thankYouInputs, setThankYouInputs] = useState({});
  const [thankYouPhotos, setThankYouPhotos] = useState({});
  const [activeCameraWishId, setActiveCameraWishId] = useState(null);

  const handleFulfill = (wishId) => {
    const note = thankYouInputs[wishId] || '';
    const photo = thankYouPhotos[wishId] || '';
    markWishFulfilled(wishId, note, photo);
    Alert.alert('Güncellendi', 'Hayal gerçekleşti olarak işaretlendi ve bildirim gönderildi.');
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={wishes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const status = STATUS_META[item.status] || STATUS_META.open;
          const wishSupports = supports.filter((s) => s.wishId === item.id);

          return (
            <View style={styles.card}>
              <View style={styles.topRow}>
                <Badge label={status.label} color={status.color} bg={status.bg} />
                <Text style={styles.date}>{item.createdAt}</Text>
              </View>

              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.meta}>
                {item.childAlias} • {item.city}
              </Text>
              <Text style={styles.desc}>{item.description}</Text>

              {wishSupports.length > 0 ? (
                <View style={styles.supportBox}>
                  <Text style={styles.supportHeading}>Gönüllü Destek Talebi</Text>
                  {wishSupports.map((s) => (
                    <View key={s.id} style={styles.supportItem}>
                      <Text style={styles.supportName}>
                        {s.volunteerName} ({s.contactNote})
                      </Text>
                      <Text style={styles.supportMsg}>{s.message}</Text>
                      {s.status === 'pending' ? (
                        <AppButton
                          title="Desteği Onayla"
                          onPress={() => {
                            approveSupport(s.id);
                            Alert.alert('Onaylandı', 'Gönüllü desteği onaylandı.');
                          }}
                          style={{ marginTop: 8, paddingVertical: 10 }}
                        />
                      ) : null}
                    </View>
                  ))}
                </View>
              ) : null}

              {item.status === WISH_STATUS.CLAIMED ? (
                <View style={styles.fulfillBox}>
                  <AppInput
                    label="Teşekkür Notu (İsteğe bağlı)"
                    value={thankYouInputs[item.id] || ''}
                    onChangeText={(text) =>
                      setThankYouInputs((prev) => ({ ...prev, [item.id]: text }))
                    }
                    placeholder="Gönüllüye iletilecek kısa bir teşekkür notu..."
                    style={{ marginBottom: 8 }}
                  />
                  {thankYouPhotos[item.id] ? (
                    <Image
                      source={{ uri: thankYouPhotos[item.id] }}
                      style={styles.thankYouPhoto}
                      resizeMode="cover"
                    />
                  ) : null}
                  <AppButton
                    title={
                      thankYouPhotos[item.id]
                        ? 'Teşekkür Fotoğrafını Değiştir'
                        : 'Teşekkür Fotoğrafı Ekle (Kamera)'
                    }
                    variant="outline"
                    onPress={() => setActiveCameraWishId(item.id)}
                    style={{ marginBottom: 8, paddingVertical: 10 }}
                  />
                  <AppButton
                    title="Hayal Gerçekleşti Olarak İşaretle"
                    variant="secondary"
                    onPress={() => handleFulfill(item.id)}
                  />
                </View>
              ) : null}
            </View>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            icon="list-outline"
            title="Henüz eklenmiş hayal yok"
            subtitle="'Hayal Ekle' sekmesinden ilk hayali ekleyebilirsiniz."
          />
        }
      />

      <CameraCaptureModal
        visible={Boolean(activeCameraWishId)}
        onClose={() => setActiveCameraWishId(null)}
        onCapture={(uri) => {
          if (activeCameraWishId) {
            setThankYouPhotos((prev) => ({ ...prev, [activeCameraWishId]: uri }));
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  title: {
    fontSize: 17,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  meta: {
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 8,
  },
  desc: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.text,
    lineHeight: 20,
  },
  supportBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginTop: SPACING.md,
  },
  supportHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 6,
  },
  supportItem: {
    marginBottom: 6,
  },
  supportName: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  supportMsg: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  fulfillBox: {
    marginTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
  },
  thankYouPhoto: {
    width: '100%',
    height: 140,
    borderRadius: RADIUS.md,
    marginBottom: 8,
    backgroundColor: COLORS.border,
  },
});
