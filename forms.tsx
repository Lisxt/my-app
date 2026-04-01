import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function FormsScreen() {
  return (
    <ThemedView style={styles.container}>
      
      {/* Título */}
      <ThemedText type="title" style={styles.title}>Forms</ThemedText>

      {/* Caixas de Formulário */}
      <View style={styles.formContainer}>
        <View style={styles.inputBox}>
          <ThemedText style={styles.inputText}>Texto</ThemedText>
        </View>
        <View style={styles.inputBox}>
          <ThemedText style={styles.inputText}>546</ThemedText>
        </View>
      </View>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f1f1',
    paddingTop: 60,
    paddingHorizontal: 30, // Margem lateral para alinhar tudo
  },
  title: {
    fontSize: 22,
    fontWeight: 'normal',
    color: '#000',
    marginBottom: 40,
  },
  formContainer: {
    gap: 25,
  },
  inputBox: {
    backgroundColor: '#E0E0E0',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  inputText: {
    color: '#000',
    fontSize: 16,
  }
});