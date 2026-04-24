import { Button, Text, View, StyleSheet } from "react-native";

export default function ProfileScreen(){
    return(
        <View style={styles.container}>
            <Text style={styles.title} >Tela de Perfil</Text>
            <Text>Nome: João Silva</Text>
            <Text>E-mail: joao@email.com</Text>

            <View style={styles.spacer}></View>

            <Button title = "Editar perfil" />
        </View>
    )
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