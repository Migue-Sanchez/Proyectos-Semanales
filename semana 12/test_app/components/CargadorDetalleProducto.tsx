import { Alert } from "react-native"
import React, { useEffect, useState } from "react"
import { Stack } from "expo-router"
import { ProductoCompleto } from "@/model/Producto"
import ProductosService from "@/service/ProductosService"
import DetalleProducto from "./DetalleProducto"
import DetalleProductoSkeleton from "./DetalleProductoSkeleton"

type CargadorDetalleProductoProps = {
  id: string
}

// Ejercicios 33 y 47 (voluntario): código común de las dos pantallas detalle/[id].tsx
export default function CargadorDetalleProducto({ id }: CargadorDetalleProductoProps) {
  const [producto, setProducto] = useState<ProductoCompleto | undefined>(undefined)

  function accionCargarProducto() {
    ProductosService.consultarProductoCompleto(id)
      .then(setProducto)
      .catch((error) => Alert.alert("Error", error.message))
  }

  useEffect(accionCargarProducto, [id])

  return (
    <Stack.Screen options={{ title: producto?.nombre ?? "" }}>
      {producto !== undefined ? (
        <DetalleProducto producto={producto} />
      ) : (
        <DetalleProductoSkeleton />
      )}
    </Stack.Screen>
  )
}
