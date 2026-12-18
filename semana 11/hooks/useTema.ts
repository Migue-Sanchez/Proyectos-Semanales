import { useColorScheme } from "react-native";
import { TemaClaro } from "../themes/TemaClaro";
import { TemaOscuro } from "../themes/TemaOscuro";

export function useTema() {
  const tema = useColorScheme();

  const temaActual = tema === "light" ? TemaClaro : TemaOscuro;

  return temaActual;
}
