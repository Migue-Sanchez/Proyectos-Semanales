import { ListaLugar, Lugar, LugarCompleto } from "@/model/Lugar";

import cargaLugaresRepo, {
  actualizarLugarRepo,
  borrarLugarRepo,
  cargaLugarCompletoRepo,
  crearLugarRepo,
} from "../repository/LugarRepository";

async function cargaLugares(): Promise<ListaLugar> {
  return cargaLugaresRepo();
}

export async function crearLugar(datos: Lugar): Promise<string | Lugar> {
  const datosRecibidos =
    datos.nombre === ""
      ? "El nombre no puede estar vacio"
      : await crearLugarRepo(datos);

  return datosRecibidos;
}

export async function cargaLugarCompleto(id: string): Promise<LugarCompleto> {
  return cargaLugarCompletoRepo(id);
}

export async function borrarLugar(id:string):Promise<void> {
   return borrarLugarRepo(id);
}

export async function actualizarLugar(
  id: string,
  nombre: string,
  pais: string,
  ciudad: string,
  urlfoto: string,
  desc: string,
): Promise<LugarCompleto> {
  return actualizarLugarRepo(id, nombre, pais, ciudad, urlfoto, desc);
}
export default cargaLugares;
