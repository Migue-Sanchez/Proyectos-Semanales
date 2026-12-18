import ProductosRepository from "@/repository/ProductosRepository";
import { Producto, ProductoCompleto, Productos } from "@/model/Producto";

async function consultarDestacados(): Promise<Productos> {
  return await ProductosRepository.consultarDestacados();
}

async function consultarPorNombre(nombre: string): Promise<Productos> {
  if (nombre.trim() === "") {
    throw new Error("El nombre está vacío");
  }
  return await ProductosRepository.consultarPorNombre(nombre);
}

async function consultarPorCategoria(categoria: string): Promise<Productos> {
  return await ProductosRepository.consultarPorCategoria(categoria);
}

async function consultarProducto(id: string): Promise<Producto> {
  return await ProductosRepository.consultarProducto(id);
}

async function consultarProductoCompleto(
  id: string,
): Promise<ProductoCompleto> {
  return await ProductosRepository.consultarProductoCompleto(id);
}

const ICONOS: Record<string, string> = {
  Procesadores: "cpu-64-bit",
  "Tarjetas gráficas": "expansion-card",
  Memorias: "memory",
  Almacenamiento: "harddisk",
  Monitores: "monitor",
  Periféricos: "keyboard",
  Portátiles: "laptop",
};

function getCategorias(): Array<string> {
  return Object.keys(ICONOS);
}

function getIconoCategoria(categoria: string): string {
  return ICONOS[categoria] ?? "help-circle-outline";
}

export default {
  consultarDestacados,
  consultarPorNombre,
  consultarPorCategoria,
  consultarProducto,
  consultarProductoCompleto,
  getCategorias,
  getIconoCategoria,
};
