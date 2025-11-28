import React from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { colors, borderRadius, spacing, fontSize, fontWeight } from '../../styles/colors';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  containerStyle,
  style,
  ...props
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputContainer}>
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <TextInput
          style={[
            styles.input,
            icon && styles.inputWithIcon,
            error && styles.inputError,
            style,
          ]}
          placeholderTextColor={colors.gray[500]}
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.white,
    marginBottom: spacing.md,
  },
  inputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 56,
    backgroundColor: colors.black,
    borderWidth: 1,
    borderColor: colors.gray[600],
    borderRadius: borderRadius['2xl'],
    paddingHorizontal: spacing.lg,
    fontSize: fontSize.lg,
    color: colors.white,
  },
  inputWithIcon: {
    paddingLeft: spacing['6xl'],
  },
  inputError: {
    borderColor: colors.red[500],
  },
  iconContainer: {
    position: 'absolute',
    left: spacing.lg,
    zIndex: 1,
  },
  errorText: {
    fontSize: fontSize.sm,
    color: colors.red[500],
    marginTop: spacing.sm,
    fontWeight: fontWeight.medium,
  },
});
