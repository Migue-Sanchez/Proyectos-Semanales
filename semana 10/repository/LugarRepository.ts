import { ListaLugar, Lugar, LugarCompleto } from "@/model/Lugar";
import axios from "axios";

async function cargaLugaresRepo(): Promise<ListaLugar> {
  const url = "http://10.0.2.2:3000/lugares";
  const respuesta = await axios.get<ListaLugar>(url);

  return respuesta.data;
}
export async function crearLugarRepo(datos: Lugar): Promise<Lugar> {
  const url = "http://10.0.2.2:3000/lugares";
  const respuesta = await axios.post<Lugar>(url, datos);
  return respuesta.data;
}

export async function cargaLugarCompletoRepo(
  id: string,
): Promise<LugarCompleto> {
  const url = `http://10.0.2.2:3000/lugares/${id}`;
  const respuesta = await axios.get<LugarCompleto>(url);

  return respuesta.data;
}

export async function borrarLugarRepo(id: string): Promise<void> {
  const url = `http://10.0.2.2:3000/lugares/${id}`;
  const respuesta = await axios.delete(url);
}

export async function actualizarLugarRepo(
  id: string,
  nombre: string,
  pais: string,
  ciudad: string,
  foto: string,
  descripcion: string,
): Promise<LugarCompleto> {
  const url = `http://10.0.2.2:3000/lugares/${id}`;
  const respuesta = await axios.put<LugarCompleto>(url, {
    nombre,
    pais,
    ciudad,
    foto,
    descripcion,
  });
  return respuesta.data;
}

export default cargaLugaresRepo;
