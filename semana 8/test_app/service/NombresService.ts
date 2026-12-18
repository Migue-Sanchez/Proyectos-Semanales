import { consultarApiNationalize } from "../api/NazionalizateApi";
import consultarNombrePais from "../api/WorldBankApi";
import { getNonmbreCache, ponerNombreCache } from "../cache/nombres";
import { Pais, Paises } from "../model/Pais";

export async function obtenerProbabilidades(nombre: string): Promise<Paises> {
  if (nombre === "") {
    throw new Error("El nombre está vacío.");
  }
  try {
    return await getNonmbreCache(nombre);
  } catch (error) {
    const resultado = await consultarApiNationalize(nombre);

    const listaPaisesNombre = await Promise.all(
      resultado.country.map(async (p) => ({
        ...p,
        nombre: await consultarNombrePais(p.country_id),
      })),
    );
    await ponerNombreCache(nombre, listaPaisesNombre);

    return listaPaisesNombre;
  }
}
