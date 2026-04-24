import { Stack } from "expo-router";

export default function RootLayout(){
    return(
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Bem-vindo' }} />
            <Stack.Screen name="details" options={{ title: 'Detalhes Gerais' }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>

    )
}