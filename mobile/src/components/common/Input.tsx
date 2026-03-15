import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { colors } from '@theme/colors';
import { typography } from '@theme/typography';

interface Props extends TextInputProps {
  label?: string;
  error?: string;
}

const Input: React.FC<Props> = ({ label, error, ...rest }) => (
  <View style={styles.container}>
    {label && <Text style={styles.label}>{label}</Text>}
    <TextInput
      style={[styles.input, error && styles.inputError]}
      placeholderTextColor={colors.gray[400]}
      {...rest}
    />
    {error && <Text style={styles.error}>{error}</Text>}
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  label: {
    marginBottom: 4,
    color: colors.gray[600],
    fontFamily: typography.fonts.bodyMedium
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray[200],
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.md,
    color: colors.gray[900],
    backgroundColor: colors.white
  },
  inputError: {
    borderColor: colors.error
  },
  error: {
    marginTop: 4,
    color: colors.error,
    fontSize: typography.sizes.xs
  }
});

export default Input;

