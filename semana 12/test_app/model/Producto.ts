import { Caracteristicas } from "./Caracteristica"
import { Opiniones } from "./Opinion"

// Se reexporta porque el componente TablaCaracteristicas lo importa desde aquí
export type { Caracteristicas } from "./Caracteristica"

// Ejercicio 6
export type Producto = {
  id: string
  nombre: string
  marca: string
  categoria: string
  descripcion: string
  foto: string
  precio: number
  destacado: boolean
  totalOpiniones: number
  mediaValoraciones: number
}

export type ProductoCompleto = Producto & {
  caracteristicas: Caracteristicas
  opiniones: Opiniones
}

export type Productos = Array<Producto>
