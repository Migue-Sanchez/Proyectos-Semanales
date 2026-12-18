import { PreguntaRealizada } from "@/model/PreguntaRealizada";

const preguntasRealizadas: PreguntaRealizada[] = [];
export const MENSAJE_INICIAL = "¡Bienvenido a Lugares del Mundo! Empieza a jugar para recibir consejos.";

export function guardarPregunta(pregunta: PreguntaRealizada) {
  preguntasRealizadas.push(pregunta);
}

export async function obtenerConsejo(): Promise<string> {
  if (preguntasRealizadas.length === 0) return MENSAJE_INICIAL;
  const correctas = preguntasRealizadas.filter((a) => a.correcto).length;
  const porcentaje = Math.round(correctas * 100 / preguntasRealizadas.length);
  const falladas = [...new Set(preguntasRealizadas.filter((a) => !a.correcto).map((a) => a.lugar))];
  return `Has acertado ${correctas} de ${preguntasRealizadas.length} preguntas (${porcentaje}%).\n\n${falladas.length ? "Repasa estos lugares: " + falladas.join(", ") : "¡Muy bien! Sigue practicando con otros lugares."}`;
}
