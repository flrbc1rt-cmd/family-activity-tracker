import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';

/**
 * A themed Text component that automatically adapts its color
 * to the current navigation theme (light/dark).
 *
 * Usage:
 *   <ThemedText style={{ fontSize: 18 }}>Hello World</ThemedText>
 */
export function ThemedText(props: TextProps) {
  const { colors } = useTheme();

  return (
    <Text {...props} style={[styles.text, { color: colors.text }, props.style]}>
      {props.children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
  },
});

export default ThemedText;
