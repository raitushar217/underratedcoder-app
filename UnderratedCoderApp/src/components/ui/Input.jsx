import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
} from 'react-native';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../../styles/colors';

export const Input = ({
  placeholder,
  value,
  onChangeText,
  icon,
  error,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  style,
  ...props
}) => {
  return (
    <View style={styles.container}>
      <View style={[styles.inputContainer, error && styles.inputError, style]}>
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <TextInput
          style={[styles.input, icon && styles.inputWithIcon]}
          placeholder={placeholder}
          placeholderTextColor={colors.gray[500]}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray[800],
    borderWidth: 1,
    borderColor: colors.gray[600],
    borderRadius: borderRadius['2xl'],
    minHeight: 56,
    paddingHorizontal: spacing.lg,
  },
  inputError: {
    borderColor: colors.red[500],
  },
  iconContainer: {
    marginRight: spacing.md,
  },
  input: {
    flex: 1,
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.white,
    padding: 0,
  },
  inputWithIcon: {
    paddingLeft: 0,
  },
  errorText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.red[500],
    marginTop: spacing.sm,
    marginLeft: spacing.md,
  },
});
