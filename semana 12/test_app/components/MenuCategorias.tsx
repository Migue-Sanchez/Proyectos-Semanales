import { FlatList, StyleSheet, View } from "react-native"
import React from "react"
import { Drawer, Text } from "react-native-paper"
import ProductosService from "@/service/ProductosService"
import { useTema } from "@/hooks/useTema"

type MenuCategoriasProps = {
  onSelect: (categoria: string) => void
}

// Ejercicio 58
export default function MenuCategorias({ onSelect }: MenuCategoriasProps) {
  const tema = useTema()
  return (
    <View style={styles.contenedor}>
      <FlatList
        data={ProductosService.getCategorias()}
        keyExtractor={(c) => c}
        ListHeaderComponent={
          <Text variant="titleMedium" style={[styles.cabecera, { color: tema.colors.onSurfaceVariant }]}>
            Categorías
          </Text>
        }
        renderItem={({ item }) => (
          <Drawer.Item
            label={item}
            icon={ProductosService.getIconoCategoria(item)}
            onPress={() => onSelect(item)}
          />
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    marginTop: 80,
  },
  cabecera: {
    marginHorizontal: 28,
    marginBottom: 8,
  },
})
