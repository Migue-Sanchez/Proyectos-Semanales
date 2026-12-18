import AsyncStorage from "@react-native-async-storage/async-storage";
import { Pais, Paises } from "../model/Pais";
import { Alert } from "react-native";

export async function ponerNombreCache(nombre: string, paises: Paises) {
  const json = JSON.stringify(paises);
  await AsyncStorage.setItem(nombre, json)
    .then(() => Alert.alert("CARGA CORRECTA"))
    .catch(() => Alert.alert("ERROR DE CARGA"));
}

export async function getNonmbreCache(nombre: string): Promise<Paises> {
  const paises = AsyncStorage.getItem(nombre)
    .then((valor) => {
      if (valor === null) {
        throw new Error("no se encuentra el nombre en el async storage");
      }
      return JSON.parse(valor);
    })
    .catch(() => {
      throw new Error("No se encuentra el nombre en el assync storage");
    });

  return paises;
}
