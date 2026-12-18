import React from "react";
import { useLocalSearchParams } from "expo-router";
import CargadorDetalleProducto from "@/components/CargadorDetalleProducto";

export default function detalle() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <CargadorDetalleProducto id={id} />;
}
