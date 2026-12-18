import { PreguntaTest } from "@/model/PreguntaTest";
import { generarPregunta } from "@/service/PreguntaService";
import { guardarPregunta } from "@/service/PreguntasRealizadasService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Text, useTheme } from "react-native-paper";

export default function Pregunta() {
  const {id, lugar} = useLocalSearchParams<{id: string; lugar: string}>();
  const [pregunta, setPregunta] = useState<PreguntaTest>();
  const [correctas, setCorrectas] = useState(0);
  const [incorrectas, setIncorrectas] = useState(0);
  const turno = useRef(0);
  const respondida = useRef(false);
  const router = useRouter();
  const tema = useTheme();
  function inicializarPregunta() {
    setPregunta(undefined);
    respondida.current = false;
    generarPregunta(id, turno.current++).then(setPregunta).catch((error: Error) => Alert.alert("Error", error.message, [{text: "Volver", onPress: () => router.back()}]));
  }
  useFocusEffect(useCallback(inicializarPregunta, [id]));
  function evaluarRespuesta(respuesta: string) {
    if (!pregunta || respondida.current) return;
    respondida.current = true;
    const correcto = respuesta === pregunta.respuesta_correcta;
    guardarPregunta({lugar, pregunta: pregunta.enunciado, correcto});
    if (correcto) {
      setCorrectas((a) => a + 1);
      router.push("/Quiz/ResultadoOk");
    } else {
      setIncorrectas((a) => a + 1);
      router.push({pathname: "/Quiz/ResultadoError", params: {respuesta: pregunta.respuesta_correcta}});
    }
  }
  return <View style={[GlobalStyles.contenedor, {backgroundColor: tema.colors.background}]}>
    <Stack.Screen options={{headerTitle: () => <View><Text style={{color: tema.colors.onPrimary}} variant="titleMedium">Preguntas sobre...</Text><Text style={{color: tema.colors.onPrimary}}>{lugar}</Text></View>}}/>
    {pregunta === undefined ? <View style={styles.centro}><ActivityIndicator animating size="large" color={tema.colors.primary}/></View> : <>
      <View style={styles.fila}><Text variant="titleMedium">Correctas: {correctas}</Text><Text variant="titleMedium">Incorrectas: {incorrectas}</Text></View>
      <View style={styles.centro}><Text variant="titleLarge">{pregunta.enunciado}</Text>{pregunta.opciones.map((a) => <Button key={a} mode="outlined" style={styles.boton} onPress={() => evaluarRespuesta(a)}>{a}</Button>)}</View>
    </>}
  </View>;
}
const styles = StyleSheet.create({fila: {flexDirection: "row", justifyContent: "space-between"}, centro: {flex: 1, justifyContent: "center"}, boton: {marginTop: 12}});
