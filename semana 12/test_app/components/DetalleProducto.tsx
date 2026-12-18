import { Alert, FlatList, Image, ScrollView, StyleSheet, View } from "react-native"
import React, { useState } from "react"
import { Button, SegmentedButtons } from "react-native-paper"
import { ProductoCompleto } from "@/model/Producto"
import { useTema } from "@/hooks/useTema"
import { useCarrito } from "@/store/CarritoStore"
import { reducirProductoCompleto } from "@/helpers/FuncionesAuxiliares"
import CabeceraProducto from "./CabeceraProducto"
import TablaCaracteristicas from "./TablaCaracteristicas"
import OpinionCard from "./OpinionCard"

// Ejercicio 34
type PestañaActiva = "caracteristicas" | "opiniones"

type DetalleProductoProps = {
  producto: ProductoCompleto
}

// Ejercicio 32
export default function DetalleProducto({ producto }: DetalleProductoProps) {
  const tema = useTema()
  const [pestañaActiva, setPestañaActiva] = useState<PestañaActiva>("caracteristicas")
  const { addProducto } = useCarrito()

  // Ejercicio 40
  function accionAñadirProducto() {
    if (producto === undefined) return
    addProducto(reducirProductoCompleto(producto))
    Alert.alert("Carrito", "Producto añadido al carrito")
  }

  return (
    <View style={[styles.contenedor, { backgroundColor: tema.colors.background }]}>
      <ScrollView>
        <Image source={{ uri: producto.foto }} style={styles.imagen} resizeMode="contain" />
        <View style={styles.contenido}>
          <CabeceraProducto producto={producto} />
          <SegmentedButtons
            value={pestañaActiva}
            onValueChange={(valor) => setPestañaActiva(valor as PestañaActiva)}
            style={{ marginTop: 8 }}
            buttons={[
              { value: "caracteristicas", label: "Características", icon: "format-list-bulleted" },
              {
                value: "opiniones",
                label: `Opiniones (${producto.opiniones.length})`,
                icon: "comment-text-multiple-outline",
              },
            ]}
          />
          {/* Ejercicio 35 */}
          {pestañaActiva === "caracteristicas" ? (
            <TablaCaracteristicas caracteristicas={producto.caracteristicas} />
          ) : (
            <FlatList
              data={producto.opiniones}
              keyExtractor={(o) => o.id}
              renderItem={({ item }) => <OpinionCard opinion={item} />}
              scrollEnabled={false}
              style={{ marginTop: 10 }}
            />
          )}
        </View>
      </ScrollView>
      <Button mode="contained" icon="cart-plus" style={styles.boton} onPress={accionAñadirProducto}>
        Añadir al carrito
      </Button>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  imagen: {
    width: "100%",
    height: 200,
    backgroundColor: "white",
  },
  contenido: {
    padding: 16,
  },
  boton: {
    margin: 16,
  },
})
