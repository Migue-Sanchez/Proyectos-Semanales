import React from "react";
import { useLocalSearchParams } from "expo-router";
import PantallaResultados from "@/components/PantallaResultados";
import ProductosService from "@/service/ProductosService";

export default function categoria() {
  const { categoria } = useLocalSearchParams<{ categoria: string }>();
  return (
    <PantallaResultados
      valor={categoria}
      titulo={categoria}
      consultar={ProductosService.consultarPorCategoria}
    />
  );
}
