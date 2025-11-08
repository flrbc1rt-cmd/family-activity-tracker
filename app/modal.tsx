import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';


export default function ModalScreen() {
  return (
    <ThemedView style={{ alignItems: 'center', justifyContent: 'center' }}>
      <ThemedText style={{ fontSize: 20, fontWeight: 'bold' }}>
        This is a modal screen
      </ThemedText>
      <ThemedText>It automatically adjusts to dark or light theme.</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
