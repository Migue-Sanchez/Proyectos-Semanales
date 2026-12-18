import React, { useCallback, useEffect, useRef, useState } from "react";
import { Alert, FlatList, Modal, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ActivityIndicator,
  IconButton,
  MD3Theme,
  Searchbar,
  Switch,
  Text,
} from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Emisora, Emisoras } from "../model/Type";
import { consultarEmisoras } from "../repository/RadioRepository";
import { temaClaro } from "../themes/TemaClaro";
import { temaOscuro } from "../themes/TemaOscuro";
import EmisoraCard from "./EmisoraCard";
import Reproductor from "./Reproductor";

type AppRadioProps = {
  tema: MD3Theme;
  setTema: React.Dispatch<React.SetStateAction<MD3Theme | undefined>>;
};
export default function AppRadio({ tema, setTema }: AppRadioProps) {
  const [busqueda, setBusqueda] = useState("");
  const [listaEmisoras, setListaEmisoras] = useState<Emisoras>([]);
  const [emisora, setEmisora] = useState<Emisora | undefined>(undefined);
  const [temaOscuroActivado, setTemaOscuroActivado] = useState(
    tema === temaOscuro,
  );
  const [offset, setOffset] = useState(0);
  const [cargando, setCargando] = useState(false);
  const [hayMas, setHayMas] = useState(false);
  const consulta = useRef("");
  const ocupado = useRef(false);
  function cambiarTema() {
    setTema(temaOscuroActivado ? temaOscuro : temaClaro);
    AsyncStorage.setItem("tema", temaOscuroActivado ? "oscuro" : "claro").catch(
      () => Alert.alert("Error", "No se pudo guardar el tema"),
    );
  }
  useEffect(() => {
    cambiarTema();
  }, [temaOscuroActivado]);
  async function accionConsultarEmisoras(
    inicio = offset,
    nombre = consulta.current,
  ) {
    if (ocupado.current || !nombre.trim()) return;
    ocupado.current = true;
    setCargando(true);
    try {
      const resultado = await consultarEmisoras(nombre, inicio, 10);
      console.log("Resultado de la búsqueda:", resultado);

      if (resultado.length === 0 && inicio === 0) {
        Alert.alert("Búsqueda", "No se encontraron emisoras");
      }
      setListaEmisoras((anterior) =>
        inicio === 0 ? resultado : [...anterior, ...resultado],
      );
      setOffset(inicio + 10);
      setHayMas(resultado.length === 10);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error
          ? error.message
          : "No se pudieron obtener las emisoras",
      );
    } finally {
      ocupado.current = false;
      setCargando(false);
    }
  }
  function buscarEmisoras() {
    console.log("Buscando emisoras:", busqueda);

    if (ocupado.current) return;

    consulta.current = busqueda;

    setListaEmisoras([]);
    setOffset(0);
    setHayMas(false);

    accionConsultarEmisoras(0, busqueda);
  }
  const renderItem = useCallback(
    ({ item }: { item: Emisora }) => (
      <EmisoraCard emisora={item} setEmisora={setEmisora} />
    ),
    [setEmisora],
  );
  return (
    <SafeAreaView
      style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
    >
      <View style={styles.cabecera}>
        <Text variant="titleLarge" style={styles.titulo}>
          Radios del Mundo
        </Text>
        <Searchbar
          placeholder="Buscar emisora..."
          value={busqueda}
          onChangeText={setBusqueda}
          onSubmitEditing={buscarEmisoras}
          onIconPress={buscarEmisoras}
        />
      </View>
      <FlatList
        data={listaEmisoras}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onEndReached={() => {
          if (hayMas) accionConsultarEmisoras();
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={cargando ? <ActivityIndicator /> : null}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
      />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <IconButton
          icon="weather-sunny"
          size={20}
          disabled={temaOscuroActivado}
        />
        <Switch
          value={temaOscuroActivado}
          onValueChange={setTemaOscuroActivado}
        />
        <IconButton
          icon="weather-night"
          size={20}
          disabled={!temaOscuroActivado}
        />
      </View>
      {emisora && (
        <Modal
          transparent
          animationType="slide"
          visible
          onRequestClose={() => setEmisora(undefined)}
        >
          <Reproductor emisora={emisora} setEmisora={setEmisora} />
        </Modal>
      )}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  contenedor: { flex: 1, paddingHorizontal: 16 },
  cabecera: { marginTop: 16, gap: 16, marginBottom: 8 },
  titulo: { textAlign: "center" },
});
