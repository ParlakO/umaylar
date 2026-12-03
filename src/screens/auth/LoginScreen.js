// W3 (State, Event Handling) & W4 (SafeAreaView, Flexbox) & W6 (ScrollView, TouchableOpacity)
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { ROLES } from '../../constants/options';
import { useAuth } from '../../context/AuthContext';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';

const ROLE_CARDS = [
  {
    role: ROLES.VOLUNTEER,
    title: 'Gönüllü Girişi',
    desc: 'Onaylı hayalleri incele, maddi veya manevi destek ol.',
    icon: 'heart-outline',
  },
  {
    role: ROLES.OFFICER,
    title: 'Kurum Yetkilisi Girişi',
    desc: 'Kurumun adına hayal ekle, gönüllü desteklerini yönet.',
    icon: 'home-outline',
  },
  {
    role: ROLES.ADMIN,
    title: 'Admin Girişi',
    desc: 'Yeni hayalleri gizlilik ve güvenlik açısından onayla.',
    icon: 'shield-checkmark-outline',
  },
];

export default function LoginScreen() {
  const { loginAsRole } = useAuth();
  const [selectedRole, setSelectedRole] = useState(ROLES.VOLUNTEER);
  const [customName, setCustomName] = useState('');

  const handleContinue = () => {
    loginAsRole(selectedRole, customName);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Ionicons name="sparkles" size={32} color={COLORS.white} />
          </View>
          <Text style={styles.brand}>Umaylar</Text>
          <Text style={styles.subtitle}>
            Çocukların hayallerini güvenli biçimde gönüllülerle buluşturun.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Giriş Rolünü Seçin</Text>

        {ROLE_CARDS.map((item) => {
          const active = selectedRole === item.role;
          return (
            <TouchableOpacity
              key={item.role}
              activeOpacity={0.85}
              onPress={() => setSelectedRole(item.role)}
              style={[styles.roleCard, active && styles.roleCardActive]}
            >
              <View style={[styles.iconBox, active && styles.iconBoxActive]}>
                <Ionicons
                  name={item.icon}
                  size={22}
                  color={active ? COLORS.white : COLORS.primary}
                />
              </View>
              <View style={styles.roleTextWrap}>
                <Text style={styles.roleTitle}>{item.title}</Text>
                <Text style={styles.roleDesc}>{item.desc}</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        <AppInput
          label="Adınız (İsteğe bağlı)"
          value={customName}
          onChangeText={setCustomName}
          placeholder="Boş bırakırsanız demo hesap adıyla girersiniz"
          style={{ marginTop: SPACING.sm }}
        />

        <AppButton title="Uygulamaya Gir" onPress={handleContinue} />

        <Text style={styles.privacyNote}>
          Not: Çocukların gerçek ad-soyad ve yüz fotoğrafları platformda paylaşılmaz.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  header: {
    alignItems: 'center',
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  logoCircle: {
    width: 68,
    height: 68,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  brand: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  roleCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  iconBoxActive: {
    backgroundColor: COLORS.primary,
  },
  roleTextWrap: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  roleDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 18,
  },
  privacyNote: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.md,
    lineHeight: 18,
  },
});
