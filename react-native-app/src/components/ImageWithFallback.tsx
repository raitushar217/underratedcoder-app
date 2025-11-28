import React from 'react';
import { Image, ImageProps, View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { colors } from '../styles/colors';

interface ImageWithFallbackProps extends ImageProps {
  fallbackIcon?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  source,
  style,
  fallbackIcon = 'image',
  ...props
}) => {
  const [hasError, setHasError] = React.useState(false);

  if (hasError) {
    return (
      <View style={[styles.fallbackContainer, style]}>
        <Icon name={fallbackIcon} size={40} color={colors.gray[400]} />
      </View>
    );
  }

  return (
    <Image
      source={source}
      style={style}
      onError={() => setHasError(true)}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  fallbackContainer: {
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
});
