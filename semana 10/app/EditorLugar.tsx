import { LugarCompleto } from "@/model/Lugar";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { actualizarLugar, crearLugar } from "../service/LugarService";

export default function EditorLugar() {
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [urlFoto, setUrlFoto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [lugarEditado, setLugarEditado] = useState<LugarCompleto | undefined>(
    undefined,
  );
  const router = useRouter();

  function botonAceptarPulsado() {
    if (lugarEditado === undefined) {
      crearLugar({
        id: "",
        nombre,
        pais,
        ciudad,
        foto: urlFoto,
      })
        .then(() => router.push("/"))
        .catch(() => Alert.alert("Error"));
    } else {
      actualizarLugar(
        lugarEditado!.id,
        nombre,
        pais,
        ciudad,
        urlFoto,
        descripcion,
      )
        .then(() => router.back())
        .catch(() => Alert.alert("Error"));
    }
  }

  type resultadosParams = {
    datos: string;
  };

  const { datos } = useLocalSearchParams<resultadosParams>();
  console.log("String recuperado en EditorLugar:", datos);

  function inicializarLugarEditado() {
    if (!datos) return;
    const deserializar: LugarCompleto = JSON.parse(datos);
    setLugarEditado(deserializar);
    setNombre(deserializar.nombre);
    setPais(deserializar.pais);
    setCiudad(deserializar.ciudad);
    setDescripcion(deserializar.descripcion);
    setUrlFoto(deserializar.foto);
  }
  useEffect(() => {
    inicializarLugarEditado();
  }, [datos]);
  return (
    <ScrollView>
      <View style={GlobalStyle.contenedor}>
        <Text style={GlobalStyle.titulo} variant="titleLarge">
          Nuevo Lugar
        </Text>
        <Image
          style={GlobalStyle.imagen}
          source={
            urlFoto === " "
              ? require("../assets/sin_imagen.png")
              : { uri: urlFoto }
          }
        ></Image>
        <TextInput
          style={styles.cuadroTexto}
          mode="outlined"
          placeholder="Nombre"
          value={nombre}
          onChangeText={setNombre}
        ></TextInput>
        <TextInput
          style={styles.cuadroTexto}
          mode="outlined"
          placeholder="País"
          value={pais}
          onChangeText={setPais}
        ></TextInput>
        <TextInput
          style={styles.cuadroTexto}
          mode="outlined"
          placeholder="Ciudad"
          value={ciudad}
          onChangeText={setCiudad}
        ></TextInput>
        <TextInput
          style={styles.cuadroTexto}
          mode="outlined"
          placeholder="URL de la foto"
          value={urlFoto}
          onChangeText={setUrlFoto}
        ></TextInput>
        <TextInput
          style={[styles.cuadroTexto, styles.cajaTexto]}
          mode="outlined"
          placeholder="Descripción"
          value={descripcion}
          onChangeText={setDescripcion}
        ></TextInput>
        <Button onPress={() => botonAceptarPulsado()} style={styles.boton}>
          Aceptar
        </Button>

        <Button onPress={() => router.push("/")} style={styles.boton2}>
          Cancelar
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  cuadroTexto: {
    gap: 10,
    borderRadius: 15,
    margin: 5,
  },
  cajaTexto: {
    minHeight: 120,
  },
  boton: {
    backgroundColor: "#19054e",
    color: "#e9dede",
    marginBottom: 10,
    marginTop: 10,
  },
  boton2: {
    backgroundColor: "#c7b9b9",
  },
});
