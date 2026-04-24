import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function ProductsListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Produtos</Text>

      <Link href="/products/1" asChild>
        <Button title="Ver Detalhes do Produto 1" />
      </Link>

      <View style={styles.spacer} />

      <Link href="/products/2" asChild>
        <Button title="Ver Detalhes do Produto 2" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  spacer: {
    height: 10,
  },
});