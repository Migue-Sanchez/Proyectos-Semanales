import { FlatList, StyleSheet, View } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { Icon, Text } from "react-native-paper";
import { Producto } from "@/model/Producto";
import { useCarrito } from "@/store/CarritoStore";
import { useTema } from "@/hooks/useTema";
import CabeceraCarrito from "@/components/CabeceraCarrito";
import ProductoItem from "@/components/ProductoItem";

export default function index() {
  const { carrito, getPrecioCarrito, borrarProducto } = useCarrito();
  const router = useRouter();
  const tema = useTema();

  function accionVerDetalle(p: Producto) {
    router.push(`/tienda/carrito/detalle/${p.id}`);
  }

  return (
    <View
      style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
    >
      <CabeceraCarrito total={getPrecioCarrito()} />
      <FlatList
        data={carrito.productos}
        keyExtractor={(p, i) => `${p.id}-${i}`}
        renderItem={({ item }) => (
          <ProductoItem
            producto={item}
            botonDetallePulsado={accionVerDetalle}
            botonQuitarPulsado={(p) => borrarProducto(p.id)}
          />
        )}
        contentContainerStyle={{ flexGrow: 1 }}
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Icon
              source="cart-off"
              size={64}
              color={tema.colors.onSurfaceVariant}
            />
            <Text variant="titleMedium">El carrito está vacío</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  vacio: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
});
