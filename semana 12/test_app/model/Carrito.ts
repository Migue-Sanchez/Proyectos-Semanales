import { Productos } from "./Producto"

// Ejercicio 18
export type Carrito = {
  productos: Productos
}

export const CARRITO_VACIO: Carrito = {
  productos: [],
}
