import { View, Text, Button, StyleSheet } from 'react-native';
import { Link, useRouter } from 'expo-router';

export default function HomeScreen() {

  const router = useRouter()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tela Inicial</Text>

      <Button title="Ir para Detalhes Gerais" 
      onPress={() => router.push('/details')} />

      <View style={styles.spacer} />

      <Button title='Ir para detalhes do Usuário'
      onPress={() => router.push('/user-detail?name=João')}/>

      <View style={styles.spacer} />

      <Link href="/(tabs)/products" asChild>
        <Button title="Ir para Produtos (Aba)" />
      </Link>

      <View style={styles.spacer} />

      <Link href="/(tabs)/settings" asChild>
        <Button title="Ir para Configurações (Aba)" />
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
    height: 12,
  },
});