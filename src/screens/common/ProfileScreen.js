// Ortak profil ve rol değiştirme / çıkış ekranı (W3 Context + W4 Layout)
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { ROLE_LABELS } from '../../constants/options';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/Badge';
import AppButton from '../../components/AppButton';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={34} color={COLORS.primary} />
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Badge label={ROLE_LABELS[user?.role] || user?.role} style={{ alignSelf: 'center', marginTop: 6 }} />

          <View style={styles.infoList}>
            <Text style={styles.infoRow}>E-posta: {user?.email}</Text>
            <Text style={styles.infoRow}>Şehir: {user?.city}</Text>
            {user?.institution ? (
              <Text style={styles.infoRow}>Kurum: {user.institution}</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoBoxTitle}>Umaylar Güvenlik İlkesi</Text>
          <Text style={styles.infoBoxText}>
            Çocukların kişisel verileri ve fotoğrafları paylaşılmaz. Tüm hayaller kurum yetkilisi ve admin onayından geçer.
          </Text>
        </View>

        <AppButton title="Rol Değiştir / Çıkış Yap" variant="outline" onPress={logout} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    padding: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },
  infoList: {
    width: '100%',
    marginTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
    gap: 6,
  },
  infoRow: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  infoBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  infoBoxTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  infoBoxText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 19,
  },
});
