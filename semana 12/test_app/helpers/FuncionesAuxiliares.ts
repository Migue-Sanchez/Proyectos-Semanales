import { Opiniones } from "@/model/Opinion"
import { Producto, ProductoCompleto } from "@/model/Producto"

// Ejercicio 7
export function calcularMedia(numeros: Array<number>): number {
  if (numeros.length === 0) return 0
  return numeros.reduce((suma, n) => suma + n, 0) / numeros.length
}

export function calcularMediaValoraciones(opiniones: Opiniones): number {
  return calcularMedia(opiniones.map((o) => o.valoracion))
}

export function reducirProductoCompleto(p: ProductoCompleto): Producto {
  return {
    id: p.id,
    nombre: p.nombre,
    marca: p.marca,
    categoria: p.categoria,
    descripcion: p.descripcion,
    foto: p.foto,
    precio: p.precio,
    destacado: p.destacado,
    totalOpiniones: p.opiniones.length,
    mediaValoraciones: calcularMediaValoraciones(p.opiniones),
  }
}
