import axios from "axios";

export default async function consultarNombrePais(
  codigo: string,
): Promise<string> {
  const url = `https://api.worldbank.org/v2/es/country/${codigo}?format=json`;

  const respuesta = await axios.get(url);
  const paises = respuesta.data[1];

  if (paises && paises.length > 0) {
    return paises[0].name;
  }

  throw new Error("no se encontro el pasi");
}
