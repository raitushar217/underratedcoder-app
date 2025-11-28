import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../../styles/colors';

export const Button = ({ 
  children, 
  onPress, 
  variant = 'default', 
  size = 'default',
  disabled = false,
  loading = false,
  style,
  ...props 
}) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'outline':
        return styles.outline;
      case 'ghost':
        return styles.ghost;
      case 'secondary':
        return styles.secondary;
      default:
        return styles.default;
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case 'sm':
        return styles.sm;
      case 'lg':
        return styles.lg;
      default:
        return styles.defaultSize;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        getVariantStyle(),
        getSizeStyle(),
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'default' ? colors.black : colors.white} />
      ) : (
        <Text style={[styles.text, variant === 'default' && styles.defaultText]}>
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius['2xl'],
    minHeight: 56,
  },
  default: {
    backgroundColor: colors.yellow[400],
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.gray[600],
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  secondary: {
    backgroundColor: colors.gray[800],
  },
  defaultSize: {
    paddingHorizontal: spacing['2xl'],
    paddingVertical: spacing.lg,
  },
  sm: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 48,
  },
  lg: {
    paddingHorizontal: spacing['3xl'],
    paddingVertical: spacing.xl,
    minHeight: 64,
  },
  text: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  defaultText: {
    color: colors.black,
  },
  disabled: {
    opacity: 0.5,
  },
});
