import { Alert, FlatList, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Stack, useNavigation, useRouter } from "expo-router";
import { DrawerActions } from "@react-navigation/native";
import { Button, IconButton, Searchbar, Text } from "react-native-paper";
import { Producto, Productos } from "@/model/Producto";
import ProductosService from "@/service/ProductosService";
import { useTema } from "@/hooks/useTema";
import AnuncioNavidad from "@/components/AnuncioNavidad";
import ProductoCard from "@/components/ProductoCard";
import { ListaProductoSkeleton } from "@/components/ProductoSkeleton";

export default function index() {
  const navigation = useNavigation();
  const router = useRouter();
  const tema = useTema();

  const [texto, setTexto] = useState("");
  const [destacados, setDestacados] = useState<Productos | undefined>(
    undefined,
  );

  function accionCargarDestacados() {
    ProductosService.consultarDestacados()
      .then(setDestacados)
      .catch((error) => Alert.alert("Error", error.message));
  }

  useEffect(accionCargarDestacados, []);

  function mostrarDrawer() {
    navigation.dispatch(DrawerActions.openDrawer());
  }

  function accionVerDetalle(p: Producto) {
    router.push(`/tienda/inicio/detalle/${p.id}`);
  }

  function accionBuscar() {
    if (texto.trim() === "") {
      Alert.alert("Búsqueda", "Escribe el nombre de un producto");
    } else {
      router.push(`/tienda/inicio/resultados/${texto.trim()}`);
    }
  }

  return (
    <Stack.Screen
      options={{
        headerLeft: () => (
          <IconButton icon="menu" iconColor="white" onPress={mostrarDrawer} />
        ),
      }}
    >
      <View
        style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
      >
        <View style={styles.fila}>
          <Searchbar
            placeholder="¿Qué estás buscando?"
            value={texto}
            onChangeText={setTexto}
            onSubmitEditing={accionBuscar}
            style={{ flex: 1 }}
          />
          <Button mode="contained" onPress={accionBuscar}>
            Buscar
          </Button>
        </View>
        <AnuncioNavidad />
        <Text variant="headlineSmall" style={styles.titulo}>
          Productos destacados
        </Text>
        {destacados === undefined ? (
          <ListaProductoSkeleton />
        ) : (
          <FlatList
            data={destacados}
            keyExtractor={(p) => p.id}
            renderItem={({ item }) => (
              <ProductoCard producto={item} onPress={accionVerDetalle} />
            )}
          />
        )}
      </View>
    </Stack.Screen>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    margin: 12,
    gap: 8,
  },
  titulo: {
    marginHorizontal: 12,
    marginVertical: 8,
  },
});
