import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { MD3Theme, PaperProvider } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { temaClaro } from "./themes/TemaClaro";
import { temaOscuro } from "./themes/TemaOscuro";
import AppRadio from "./components/AppRadio";

export default function App() {
  const [tema, setTema] = useState<MD3Theme | undefined>(undefined);
  async function cargarTemaInicial() {
    try {
      const valor = await AsyncStorage.getItem("tema");
      setTema(valor === "oscuro" ? temaOscuro : temaClaro);
    } catch { setTema(temaClaro); }
  }
  useEffect(() => { cargarTemaInicial(); }, []);
  if (!tema) return <View />;
  return <SafeAreaProvider><PaperProvider theme={tema}>
    <AppRadio tema={tema} setTema={setTema} />
  </PaperProvider></SafeAreaProvider>;
}
