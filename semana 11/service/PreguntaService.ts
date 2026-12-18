import { PreguntaTest } from "@/model/PreguntaTest";
import cargaLugares from "./LugarService";

export async function generarPregunta(id: string, turno: number): Promise<PreguntaTest> {
  const lugares = await cargaLugares();
  const lugar = lugares.find((a) => a.id === id);
  if (!lugar) throw new Error("No se encuentra el lugar");
  const campos = ["pais", "ciudad", "nombre"] as const;
  const campo = campos[turno % campos.length];
  const correcta = lugar[campo];
  const otras = [...new Set(lugares.map((a) => a[campo]))].filter((a) => a !== correcta);
  if (otras.length < 3) throw new Error("Se necesitan más lugares para generar preguntas");
  const opciones = otras.slice(turno % (otras.length - 2), turno % (otras.length - 2) + 3);
  opciones.splice(turno % 4, 0, correcta);
  const enunciado = campo === "pais" ? `¿En qué país está ${lugar.nombre}?` : campo === "ciudad" ? `¿En qué ciudad está ${lugar.nombre}?` : `¿Qué lugar famoso de nuestra lista está en ${lugar.ciudad}, ${lugar.pais}?`;
  return {enunciado, opciones, respuesta_correcta: correcta};
}
