import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function IconesScreen() {
  return (
    <ThemedView style={styles.container}>
      
      {/* Cabeçalho com Triângulo e Título */}
      <View style={styles.header}>
        <Ionicons name="triangle" size={60} color="#D3D3D3" style={styles.triangle} />
        <ThemedText type="title" style={styles.title}>Ícones</ThemedText>
      </View>

      {/* Lista de Cards */}
      <View style={styles.cardsContainer}>
        <View style={styles.card}>
          <ThemedText style={styles.cardText}>Card 1</ThemedText>
        </View>
        <View style={styles.card}>
          <ThemedText style={styles.cardText}>Card 3</ThemedText>
        </View>
        <View style={styles.card}>
          <ThemedText style={styles.cardText}>Card 3</ThemedText>
        </View>
      </View>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    paddingTop: 60, // Dá um espaço no topo da tela
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 50,
    position: 'relative', // Permite posicionar o triângulo de forma absoluta
  },
  triangle: {
    position: 'absolute',
    left: 20, // Fixa o triângulo no canto esquerdo
  },
  title: {
    fontSize: 22,
    fontWeight: 'normal',
    color: '#000',
  },
  cardsContainer: {
    paddingHorizontal: 40,
    gap: 20, // Cria o espaçamento entre os cards automaticamente
  },
  card: {
    backgroundColor: '#E0E0E0', // Cor cinza do wireframe
    paddingVertical: 25,
    alignItems: 'center',
  },
  cardText: {
    color: '#000',
    fontSize: 16,
  }
});