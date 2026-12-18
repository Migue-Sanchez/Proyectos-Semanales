import axios from "axios"
import { Platform } from "react-native"
import { Producto, ProductoCompleto, Productos } from "@/model/Producto"

const IP = Platform.OS === "android" ? "10.0.2.2" : "localhost"
const URL_BASE = `http://${IP}:3000`

// Ejercicio 16
async function consultarDestacados(): Promise<Productos> {
  const respuesta = await axios.get<Productos>(`${URL_BASE}/productos`, {
    params: { destacado: true },
  })
  return respuesta.data
}

async function consultarPorNombre(nombre: string): Promise<Productos> {
  const respuesta = await axios.get<Productos>(`${URL_BASE}/productos`, {
    params: { nombre_like: nombre },
  })
  return respuesta.data
}

async function consultarPorCategoria(categoria: string): Promise<Productos> {
  const respuesta = await axios.get<Productos>(`${URL_BASE}/productos`, {
    params: { categoria },
  })
  return respuesta.data
}

async function consultarProducto(id: string): Promise<Producto> {
  const respuesta = await axios.get<Producto>(`${URL_BASE}/productos/${id}`)
  return respuesta.data
}

async function consultarProductoCompleto(id: string): Promise<ProductoCompleto> {
  const url = `${URL_BASE}/productos/${id}?_embed=caracteristicas&_embed=opiniones`
  const respuesta = await axios.get<ProductoCompleto>(url)
  return respuesta.data
}

export default {
  consultarDestacados,
  consultarPorNombre,
  consultarPorCategoria,
  consultarProducto,
  consultarProductoCompleto,
}
