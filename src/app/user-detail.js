import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function UserDetailScreen(){
    const { name } = useLocalSearchParams()

    return(
        <View>
            <Text>Tela de Detalhes do Usuário</Text>
            <Text>Nome: { name }</Text>
        </View>
    )
}