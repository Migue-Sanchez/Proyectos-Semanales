import TarjetaLugar from "@/components/TarjetaLugar";
import { ListaLugar } from "@/model/Lugar";
import cargaLugares from "@/service/LugarService";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { IconButton, Text } from "react-native-paper";

export default function index() {
  const [listaLugares, setListaLugares] = useState<ListaLugar>([]);
  const router = useRouter();

  function inizializarListaLugares() {
    cargaLugares()
      .then(setListaLugares)
      .catch(() => Alert.alert("Error"));
  }
  useEffect(() => {
    inizializarListaLugares();
  }, []);

  return (
    <View style={GlobalStyle.contenedor}>
      <Text style={GlobalStyle.titulo} variant="titleLarge">
        Lugares de Mundo
      </Text>
      <FlatList
        data={listaLugares}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link style={{ marginBottom: 12 }} href={`./DetalleLugar/${item.id}`}>
            <TarjetaLugar lugar={item}></TarjetaLugar>
          </Link>
        )}
      ></FlatList>
      <IconButton
        style={styles.estiloBoton}
        icon={"plus"}
        iconColor="white"
        containerColor="#2196F3"
        size={32}
        onPress={() => router.push("/EditorLugar")}
      ></IconButton>
    </View>
  );
}

const styles = StyleSheet.create({
  estiloBoton: {
    position: "absolute",
    backgroundColor: "#2196F3",
    right: 20,
    bottom: 20,
  },
});
