import { ActivityIndicator, Alert, FlatList, StyleSheet, View } from "react-native"
import React, { useEffect, useState } from "react"
import { Stack, useRouter } from "expo-router"
import { Icon, Text } from "react-native-paper"
import { Producto, Productos } from "@/model/Producto"
import { useTema } from "@/hooks/useTema"
import ProductoCard from "./ProductoCard"

type PantallaResultadosProps = {
  valor: string
  titulo: string
  consultar: (valor: string) => Promise<Productos>
}

// Ejercicio 59 c (voluntario): código común a resultados/[nombre] y categoria/[categoria]
export default function PantallaResultados({ valor, titulo, consultar }: PantallaResultadosProps) {
  const [productos, setProductos] = useState<Productos | undefined>(undefined)
  const router = useRouter()
  const tema = useTema()

  // Ejercicio 37
  function accionCargarProductos() {
    setProductos(undefined)
    consultar(valor)
      .then(setProductos)
      .catch((error) => Alert.alert("Error", error.message))
  }

  useEffect(accionCargarProductos, [valor])

  function accionVerDetalle(p: Producto) {
    router.push(`/tienda/inicio/detalle/${p.id}`)
  }

  return (
    <Stack.Screen options={{ title: titulo }}>
      <View style={[styles.contenedor, { backgroundColor: tema.colors.background }]}>
        {productos === undefined ? (
          <View style={styles.centrado}>
            <ActivityIndicator size="large" color={tema.colors.primary} />
          </View>
        ) : (
          // Ejercicios 38 y 39
          <FlatList
            data={productos}
            keyExtractor={(p) => p.id}
            renderItem={({ item }) => <ProductoCard producto={item} onPress={accionVerDetalle} />}
            contentContainerStyle={{ flexGrow: 1 }}
            ListEmptyComponent={
              <View style={styles.centrado}>
                <Icon source="magnify-close" size={64} color={tema.colors.onSurfaceVariant} />
                <Text variant="titleMedium">No se encontraron productos</Text>
              </View>
            }
          />
        )}
      </View>
    </Stack.Screen>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  centrado: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
})
