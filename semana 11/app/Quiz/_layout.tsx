import { Stack } from "expo-router";
import { useTema } from "@/hooks/useTema";

export default function _layout() {
  const tema = useTema();
  return <Stack screenOptions={{headerStyle: {backgroundColor: tema.colors.primary}, headerTintColor: tema.colors.onPrimary}}>
    <Stack.Screen name="index" options={{title: "Elige un lugar"}} />
    <Stack.Screen name="Pregunta" options={{title: "Preguntas sobre..."}} />
    <Stack.Screen name="ResultadoOk" options={{title: "Correcto"}} />
    <Stack.Screen name="ResultadoError" options={{title: "Incorrecto", headerStyle: {backgroundColor: tema.colors.error}, headerTintColor: tema.colors.onError}} />
  </Stack>;
}
