import TarjetaLugar from "@/components/TarjetaLugar";
import { ListaLugar } from "@/model/Lugar";
import cargaLugares from "@/service/LugarService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, FlatList, Pressable, View } from "react-native";

export default function index() {
  const [listaLugares, setListaLugares] = useState<ListaLugar>([]);
  const router = useRouter();
  function inicializarListaLugares() {
    cargaLugares().then(setListaLugares).catch(() => Alert.alert("Error"));
  }
  function comenzarJuego(id: string, lugar: string) {
    router.push({pathname: "/Quiz/Pregunta", params: {id, lugar}});
  }
  useFocusEffect(useCallback(inicializarListaLugares, []));
  return <View style={GlobalStyles.contenedor}>
    <FlatList data={listaLugares} keyExtractor={(item) => item.id} renderItem={({item}) => <Pressable onPress={() => comenzarJuego(item.id, `${item.nombre} (${item.ciudad}, ${item.pais})`)}><TarjetaLugar lugar={item}/></Pressable>}/>
  </View>;
}
