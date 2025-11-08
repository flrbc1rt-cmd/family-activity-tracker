import { useTheme } from '@react-navigation/native';
import * as React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';

/**
 * A themed View component that adapts its background color
 * based on the current navigation theme (light/dark).
 *
 * Usage:
 *   <ThemedView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
 *     <ThemedText>Hello World</ThemedText>
 *   </ThemedView>
 */
export function ThemedView(props: ViewProps) {
  const { colors } = useTheme();

  return (
    <View {...props} style={[styles.container, { backgroundColor: colors.background }, props.style]}>
      {props.children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ThemedView;

