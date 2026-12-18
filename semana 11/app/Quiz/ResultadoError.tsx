import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, Icon, Text, useTheme } from "react-native-paper";
import { GlobalStyles } from "@/styles/GlobalStyles";

export default function ResultadoError() {
  const router = useRouter();
  const tema = useTheme();
  const {respuesta} = useLocalSearchParams<{respuesta: string}>();
  return <View style={[GlobalStyles.contenedor, {backgroundColor: tema.colors.background}, styles.contenedor]}>
    <View style={[styles.icono, {backgroundColor: tema.colors.errorContainer}]}><Icon source="close-circle" size={110} color={tema.colors.error}/></View>
    <Text variant="headlineMedium">¡Respuesta incorrecta!</Text>
    <Text variant="titleLarge" style={styles.texto}>La respuesta correcta era: {respuesta}</Text>
    <Text variant="bodyLarge" style={styles.texto}>¡Sigue intentándolo y aprende de tu experiencia!</Text>
    <Button mode="contained" onPress={() => router.back()}>Siguiente pregunta</Button>
    <Button mode="outlined" onPress={() => router.dismiss(2)}>Cambiar de lugar</Button>
  </View>;
}
const styles = StyleSheet.create({contenedor: {justifyContent: "space-evenly"}, icono: {alignSelf: "center", borderRadius: 100, padding: 30}, texto: {textAlign: "center"}});
