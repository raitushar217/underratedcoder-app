import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { colors, borderRadius, spacing, fontSize, fontWeight } from '../../styles/colors';

interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  size?: 'default' | 'sm' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onPress,
  variant = 'default',
  size = 'default',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const buttonStyles = [
    styles.button,
    styles[variant],
    styles[`size_${size}`],
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`size_${size}Text`],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'default' ? colors.black : colors.white} />
      ) : (
        typeof children === 'string' ? (
          <Text style={textStyles}>{children}</Text>
        ) : (
          children
        )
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
    paddingHorizontal: spacing.lg,
  },
  
  // Variants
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
  
  // Sizes
  size_default: {
    height: 48,
    paddingHorizontal: spacing.lg,
  },
  size_sm: {
    height: 40,
    paddingHorizontal: spacing.md,
  },
  size_lg: {
    height: 56,
    paddingHorizontal: spacing.xl,
  },
  
  // Text styles
  text: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    textAlign: 'center',
  },
  defaultText: {
    color: colors.black,
  },
  outlineText: {
    color: colors.white,
  },
  ghostText: {
    color: colors.white,
  },
  secondaryText: {
    color: colors.gray[400],
  },
  
  // Size text
  size_defaultText: {
    fontSize: fontSize.base,
  },
  size_smText: {
    fontSize: fontSize.sm,
  },
  size_lgText: {
    fontSize: fontSize.lg,
  },
  
  // States
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.5,
  },
});
