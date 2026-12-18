export type Lugar = {
  id: string;
  nombre: string;
  pais: string;
  ciudad: string;
  foto: string;
};

export type LugarCompleto = {
  id: string;
  nombre: string;
  pais: string;
  ciudad: string;
  foto: string;
  descripcion: string;
};

export type ListaLugar = Lugar[];
