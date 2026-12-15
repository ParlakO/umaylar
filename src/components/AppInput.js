// W3 (Forms) & W6 (TextInput) & W8 (Inline Validation) - Tema uyumlu etiketli metin girişi
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { FONTS, RADIUS, SPACING } from '../constants/theme';
import { useTheme, useThemedStyles } from '../context/ThemeContext';

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  keyboardType = 'default',
  error,
  helperText,
  style,
}) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.wrapper, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        multiline={multiline}
        keyboardType={keyboardType}
        style={[
          styles.input,
          multiline && styles.multiline,
          error ? styles.inputError : null,
        ]}
      />
      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    wrapper: {
      marginBottom: SPACING.md,
    },
    label: {
      fontSize: 14,
      fontFamily: FONTS.semiBold,
      color: colors.text,
      marginBottom: 6,
    },
    input: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.md,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 15,
      fontFamily: FONTS.regular,
      color: colors.text,
    },
    inputError: {
      borderColor: colors.danger,
      backgroundColor: colors.dangerBg,
    },
    multiline: {
      minHeight: 92,
      textAlignVertical: 'top',
    },
    errorText: {
      fontSize: 12,
      fontFamily: FONTS.medium,
      color: colors.danger,
      marginTop: 4,
    },
    helperText: {
      fontSize: 12,
      fontFamily: FONTS.regular,
      color: colors.textSecondary,
      marginTop: 4,
    },
  });
