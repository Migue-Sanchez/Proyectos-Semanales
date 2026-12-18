import { LugarCompleto } from "@/model/Lugar";
import { borrarLugar, cargaLugarCompleto } from "@/service/LugarService";
import { GlobalStyles } from "@/styles/GlobalStyles";
import { Image } from "expo-image";
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";

type id = {
  id: string;
};

export default function DetalleLugar() {
  const [lugar, setLugar] = useState<LugarCompleto | undefined>(undefined);
  const { id } = useLocalSearchParams<id>();

  const router = useRouter();

  function inicializarLugarCompleto() {
    cargaLugarCompleto(id)
      .then(setLugar)
      .catch(() => Alert.alert("Error"));
  }

  function botonBorrarPulsado() {
    Alert.alert(
      "Se va a borrar el lugar, ¿Desea continuar?",
      "El lugar eliminado no podrá ser recuperado",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Aceptar",
          onPress: () =>
            borrarLugar(id)
              .then(() => router.back())
              .catch(() => Alert.alert("Error")),
        },
      ],
    );
  }

  function botonEditarPulsado() {
    const datos = JSON.stringify(lugar);
    router.push({
      pathname: "/Lugares/EditorLugar",
      params: { datos },
    });
  }

  useFocusEffect(useCallback(inicializarLugarCompleto, [id]));

  console.log(id);

  return (
    <View style={GlobalStyles.contenedor}>
      {lugar !== undefined ? (
        <View>
          <Stack.Screen options={{title: lugar.nombre}} />
          <Image
            style={GlobalStyles.imagen}
            source={{ uri: lugar?.foto }}
            contentFit="cover"
          />
          <Text variant="bodyMedium">{lugar?.descripcion}</Text>
          <Button
            style={{ backgroundColor: "#0d0461" }}
            onPress={() => router.back()}
          >
            Salir
          </Button>

          <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
            <IconButton
              icon="delete"
              containerColor="#ef4444"
              size={32}
              iconColor="white"
              onPress={() => botonBorrarPulsado()}
            />
            <IconButton
              icon="pencil"
              containerColor="#10b981"
              size={32}
              iconColor="white"
              onPress={() => botonEditarPulsado()}
            />
          </View>
        </View>
      ) : (
        <Text>Error</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
