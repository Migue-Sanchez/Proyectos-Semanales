import React from "react";
import { useLocalSearchParams } from "expo-router";
import PantallaResultados from "@/components/PantallaResultados";
import ProductosService from "@/service/ProductosService";

export default function resultados() {
  const { nombre } = useLocalSearchParams<{ nombre: string }>();
  return (
    <PantallaResultados
      valor={nombre}
      titulo={`Resultados de "${nombre}"`}
      consultar={ProductosService.consultarPorNombre}
    />
  );
}
