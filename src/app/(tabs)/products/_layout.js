import { Stack } from 'expo-router';

export default function ProductsStackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Lista de Produtos' }} />
      <Stack.Screen name="[id]" options={{ title: 'Detalhes do Produto' }} />
    </Stack>
  );
}