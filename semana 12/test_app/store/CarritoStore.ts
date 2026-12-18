import { create } from "zustand";
import { Carrito, CARRITO_VACIO } from "@/model/Carrito";
import { Producto } from "@/model/Producto";

type CarritoStore = {
  carrito: Carrito;
  setCarrito: (nuevoCarrito: Carrito) => void;
  addProducto: (producto: Producto) => void;
  borrarProducto: (id: string) => void;
  getPrecioCarrito: () => number;
};

export const useCarrito = create<CarritoStore>((set, get) => ({
  carrito: CARRITO_VACIO,
  setCarrito: (nuevoCarrito: Carrito) => set({ carrito: nuevoCarrito }),
  addProducto: (producto: Producto) => {
    const carritoActual = get().carrito;
    set({ carrito: { productos: [...carritoActual.productos, producto] } });
  },
  borrarProducto: (id: string) => {
    const productos = get().carrito.productos;
    const posicion = productos.findIndex((p) => p.id === id);
    if (posicion === -1) return;
    set({
      carrito: { productos: productos.filter((_, i) => i !== posicion) },
    });
  },
  getPrecioCarrito: () =>
    get().carrito.productos.reduce((suma, p) => suma + p.precio, 0),
}));
