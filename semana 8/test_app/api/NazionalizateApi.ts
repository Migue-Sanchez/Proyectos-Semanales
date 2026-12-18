import axios from "axios";
import { Pais, Paises, RespuestaNationalize } from "../model/Pais";

export async function consultarApiNationalize(
  nombre: string,
): Promise<RespuestaNationalize> {
  const url = `https://api.nationalize.io/?name=${nombre}`;

  const respuesta = await axios.get<RespuestaNationalize>(url);
  return respuesta.data;
}
