import { LugarCompleto } from "@/model/Lugar";
import { actualizarLugar, crearLugar } from "@/service/LugarService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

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
        descripcion,
      } as LugarCompleto)
        .then(() => router.back())
        .catch((error: Error) =>
          Alert.alert("Error", error.message || "Error al crear el lugar"),
        );
    } else {
      actualizarLugar(
        lugarEditado.id,
        nombre,
        pais,
        ciudad,
        urlFoto,
        descripcion,
      )
        .then(() => router.back())
        .catch((error: Error) =>
          Alert.alert("Error", error.message || "Error al actualizar el lugar"),
        );
    }
  }

  type resultadosParams = {
    datos?: string;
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
      <View style={GlobalStyles.contenedor}>
        <Stack.Screen options={{title: lugarEditado ? "Editar lugar" : "Nuevo lugar"}} />
        <Image
          style={GlobalStyles.imagen}
          source={
            urlFoto.trim() === ""
              ? require("../../assets/sin_imagen.png")
              : { uri: urlFoto }
          }
          contentFit="cover"
        />
        <TextInput
          style={styles.cuadroTexto}
          mode="outlined"
          placeholder="Nombre"
          value={nombre}
          onChangeText={setNombre}
        />
        <TextInput
          style={styles.cuadroTexto}
          mode="outlined"
          placeholder="País"
          value={pais}
          onChangeText={setPais}
        />
        <TextInput
          style={styles.cuadroTexto}
          mode="outlined"
          placeholder="Ciudad"
          value={ciudad}
          onChangeText={setCiudad}
        />
        <TextInput
          style={styles.cuadroTexto}
          mode="outlined"
          placeholder="URL de la foto"
          value={urlFoto}
          onChangeText={setUrlFoto}
        />
        <TextInput
          style={[styles.cuadroTexto, styles.cajaTexto]}
          mode="outlined"
          placeholder="Descripción"
          value={descripcion}
          onChangeText={setDescripcion}
        />
        <Button
          mode="contained"
          onPress={botonAceptarPulsado}
          style={styles.boton}
          textColor="#e9dede"
        >
          Aceptar
        </Button>

        <Button
          mode="outlined"
          onPress={() => router.back()}
          style={styles.boton2}
        >
          Cancelar
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  cuadroTexto: {
    margin: 5,
  },
  cajaTexto: {
    minHeight: 120,
  },
  boton: {
    backgroundColor: "#19054e",
    marginBottom: 10,
    marginTop: 10,
  },
  boton2: {
    backgroundColor: "#c7b9b9",
  },
});
