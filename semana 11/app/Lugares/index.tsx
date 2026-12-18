import TarjetaLugar from "@/components/TarjetaLugar";
import { ListaLugar } from "@/model/Lugar";
import cargaLugares from "@/service/LugarService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { Link, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";

export default function index() {
  const [listaLugares, setListaLugares] = useState<ListaLugar>([]);

  const tema = useTheme();

  function inicializarListaLugares() {
    cargaLugares()
      .then(setListaLugares)
      .catch(() => Alert.alert("Error"));
  }

  useFocusEffect(useCallback(inicializarListaLugares, []));

  return (
    <View style={GlobalStyles.contenedor}>
      <FlatList
        data={listaLugares}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link
            style={{ marginBottom: 12 }}
            href={{
              pathname: "/Lugares/DetalleLugar/[id]",
              params: { id: item.id },
            }}
          >
            <TarjetaLugar lugar={item} />
          </Link>
        )}
      />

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
