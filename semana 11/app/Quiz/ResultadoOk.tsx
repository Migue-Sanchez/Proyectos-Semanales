import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, Icon, Text, useTheme } from "react-native-paper";
import { GlobalStyles } from "@/styles/GlobalStyles";

export default function ResultadoOk() {
  const router = useRouter();
  const tema = useTheme();
  
  return <View style={[GlobalStyles.contenedor, {backgroundColor: tema.colors.background}, styles.contenedor]}>
    <View style={[styles.icono, {backgroundColor: tema.colors.primaryContainer}]}><Icon source="trophy" size={110} color={tema.colors.primary}/></View>
    <Text variant="headlineMedium">¡Respuesta correcta!</Text>
    
    <Text variant="bodyLarge" style={styles.texto}>¡Enhorabuena! Has acertado la pregunta.</Text>
    <Button mode="contained" onPress={() => router.back()}>Siguiente pregunta</Button>
    <Button mode="outlined" onPress={() => router.dismiss(2)}>Cambiar de lugar</Button>
  </View>;
}
const styles = StyleSheet.create({contenedor: {justifyContent: "space-evenly"}, icono: {alignSelf: "center", borderRadius: 100, padding: 30}, texto: {textAlign: "center"}});
