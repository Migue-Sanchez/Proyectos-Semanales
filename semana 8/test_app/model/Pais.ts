export type Pais = {
  country_id: string;
  probability: number;
  nombre: string;
};
export type RespuestaNationalize = {
  count: number;
  name: string;
  country: Pais[];
};

export type Paises = Pais[];
