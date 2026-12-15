// W9: expo-camera ile hayal veya teşekkür fotoğrafı çekme modalı (web-safe, tema uyumlu)
import React, { useRef, useState } from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, RADIUS, SPACING } from '../constants/theme';
import { useTheme, useThemedStyles } from '../context/ThemeContext';
import AppButton from './AppButton';

let CameraView = null;
let useCameraPermissions = () => [{ granted: false }, async () => ({ granted: false })];

if (Platform.OS !== 'web') {
  const expoCamera = require('expo-camera');
  CameraView = expoCamera.CameraView;
  useCameraPermissions = expoCamera.useCameraPermissions;
}

export default function CameraCaptureModal({ visible, onClose, onCapture }) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [previewUri, setPreviewUri] = useState(null);
  const cameraRef = useRef(null);

  const handleTakePhoto = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.6 });
      if (photo?.uri) {
        setPreviewUri(photo.uri);
      }
    } catch {
      Alert.alert('Kamera Hatası', 'Fotoğraf çekilirken bir sorun oluştu.');
    }
  };

  const handleConfirm = () => {
    if (previewUri) {
      onCapture(previewUri);
      setPreviewUri(null);
      onClose();
    }
  };

  const handleClose = () => {
    setPreviewUri(null);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={handleClose}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Fotoğraf Ekle</Text>
          <TouchableOpacity
            onPress={handleClose}
            accessibilityRole="button"
            accessibilityLabel="Kamerayı kapat"
            style={styles.closeBtn}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.privacyStrip}>
          <Ionicons name="shield-checkmark-outline" size={16} color={colors.warning} />
          <Text style={styles.privacyText}>
            Gizlilik: Çocuğun yüzünü çekmeyin; yalnızca eşya, çizim veya teşekkür notu ekleyin.
          </Text>
        </View>

        {Platform.OS === 'web' || !CameraView ? (
          <View style={styles.centerBox}>
            <Ionicons name="camera-outline" size={48} color={colors.textSecondary} />
            <Text style={styles.centerTitle}>Kamera Mobil Cihazda Kullanılır</Text>
            <Text style={styles.centerText}>
              Expo Go üzerinden Android veya iOS cihazda gerçek kamera ile fotoğraf çekebilirsiniz.
            </Text>
            <AppButton
              title="Kapat"
              variant="outline"
              onPress={handleClose}
              style={{ marginTop: SPACING.md }}
            />
          </View>
        ) : !permission?.granted ? (
          <View style={styles.centerBox}>
            <Ionicons name="camera-outline" size={48} color={colors.primary} />
            <Text style={styles.centerTitle}>Kamera İzni Gerekli</Text>
            <Text style={styles.centerText}>
              Hayal veya teşekkür görseli eklemek için kamera erişimine izin vermeniz gerekiyor.
            </Text>
            <AppButton
              title="Kamera İznini Ver"
              onPress={requestPermission}
              style={{ marginTop: SPACING.md, width: '100%' }}
            />
          </View>
        ) : previewUri ? (
          <View style={styles.previewWrap}>
            <Image source={{ uri: previewUri }} style={styles.previewImage} resizeMode="cover" />
            <View style={styles.previewActions}>
              <AppButton
                title="Tekrar Çek"
                variant="outline"
                onPress={() => setPreviewUri(null)}
                style={{ flex: 1 }}
              />
              <AppButton title="Fotoğrafı Kullan" onPress={handleConfirm} style={{ flex: 1 }} />
            </View>
          </View>
        ) : (
          <View style={styles.cameraWrap}>
            <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
            <View style={styles.controls}>
              <TouchableOpacity
                onPress={() => setFacing((prev) => (prev === 'back' ? 'front' : 'back'))}
                style={styles.flipBtn}
                accessibilityRole="button"
                accessibilityLabel="Kamerayı çevir"
              >
                <Ionicons name="camera-reverse-outline" size={24} color={colors.white} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleTakePhoto}
                style={styles.shutterOuter}
                accessibilityRole="button"
                accessibilityLabel="Fotoğraf çek"
              >
                <View style={styles.shutterInner} />
              </TouchableOpacity>

              <View style={{ width: 48 }} />
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: SPACING.md,
      paddingTop: SPACING.lg,
      paddingBottom: SPACING.sm,
      backgroundColor: colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: {
      fontSize: 17,
      fontFamily: FONTS.bold,
      color: colors.text,
    },
    closeBtn: {
      padding: 4,
    },
    privacyStrip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      backgroundColor: colors.warningBg,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
    },
    privacyText: {
      flex: 1,
      fontSize: 12,
      fontFamily: FONTS.semiBold,
      color: colors.warning,
    },
    centerBox: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: SPACING.lg,
    },
    centerTitle: {
      fontSize: 17,
      fontFamily: FONTS.bold,
      color: colors.text,
      marginTop: SPACING.sm,
      textAlign: 'center',
    },
    centerText: {
      fontSize: 14,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      marginTop: 6,
      textAlign: 'center',
      lineHeight: 20,
    },
    cameraWrap: {
      flex: 1,
      backgroundColor: '#000',
    },
    camera: {
      flex: 1,
    },
    controls: {
      position: 'absolute',
      bottom: 28,
      left: 0,
      right: 0,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
    },
    flipBtn: {
      width: 48,
      height: 48,
      borderRadius: RADIUS.full,
      backgroundColor: 'rgba(0,0,0,0.55)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    shutterOuter: {
      width: 74,
      height: 74,
      borderRadius: RADIUS.full,
      borderWidth: 4,
      borderColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    shutterInner: {
      width: 58,
      height: 58,
      borderRadius: RADIUS.full,
      backgroundColor: colors.white,
    },
    previewWrap: {
      flex: 1,
      padding: SPACING.md,
    },
    previewImage: {
      flex: 1,
      borderRadius: RADIUS.lg,
      backgroundColor: '#000',
    },
    previewActions: {
      flexDirection: 'row',
      gap: 10,
      marginTop: SPACING.md,
    },
  });
