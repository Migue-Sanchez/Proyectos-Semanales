import { Emisoras } from "../model/Type";
import axios from "axios";

type EmisoraAPI = {
  stationuuid: string;
  name: string;
  favicon: string;
  tags: string;
  country: string;
  countrycode: string;
  language: string;
  url: string;
};

export async function consultarEmisoras(
  nombre: string,
  offset: number = 0,
  limit: number = 10,
): Promise<Emisoras> {
  const imagenDefecto = "https://placehold.co/300x300/png?text=Radio";

  const nombreProtegido = encodeURIComponent(nombre);

  const url = `https://de1.api.radio-browser.info/json/stations/byname/${nombreProtegido}`;

  const respuesta = await axios.get<EmisoraAPI[]>(url, {
    headers: {
      "User-Agent": "RadiosMundo/1.0",
    },
    params: {
      offset: offset,
      limit: limit,
    },
  });

  return respuesta.data.map((p) => ({
    id: p.stationuuid,
    nombre: p.name,
    icono: p.favicon || imagenDefecto,
    tags: p.tags.split(",").slice(0, 8),
    pais: p.country,
    codigoPais: p.countrycode,
    idioma: p.language,
    url: p.url,
  }));
}
