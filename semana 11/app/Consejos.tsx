import { obtenerConsejo } from "@/service/PreguntasRealizadasService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import { ActivityIndicator, Text, useTheme } from "react-native-paper";

export default function Consejos() {
  const [consejo, setConsejo] = useState("");
  const tema = useTheme();
  function inicializarConsejo() {
    setConsejo("");
    obtenerConsejo().then(setConsejo).catch((error: Error) => Alert.alert("Error", error.message));
  }
  useFocusEffect(useCallback(inicializarConsejo, []));
  return <View style={[GlobalStyles.contenedor, {backgroundColor: tema.colors.background}]}>
    {consejo === "" ? <ActivityIndicator animating size="large"/> : <ScrollView><Text variant="titleLarge">Consejos para mejorar</Text><Text variant="bodyLarge">{consejo}</Text></ScrollView>}
  </View>;
}
