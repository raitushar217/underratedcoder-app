import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, borderRadius, spacing, fontSize, fontWeight } from '../../styles/colors';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'success' | 'error';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  style,
  textStyle,
}) => {
  return (
    <View style={[styles.badge, styles[variant], style]}>
      <Text style={[styles.text, styles[`${variant}Text`], textStyle]}>
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  
  // Variants
  default: {
    backgroundColor: colors.yellow[400],
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.yellow[400] + '80', // 50% opacity
  },
  success: {
    backgroundColor: colors.green[500],
  },
  error: {
    backgroundColor: colors.red[500],
  },
  
  // Text styles
  text: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
  },
  defaultText: {
    color: colors.black,
  },
  outlineText: {
    color: colors.yellow[400],
  },
  successText: {
    color: colors.white,
  },
  errorText: {
    color: colors.white,
  },
});
