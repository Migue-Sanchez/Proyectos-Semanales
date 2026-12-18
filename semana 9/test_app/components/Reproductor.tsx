import React, { useEffect, useRef, useState } from "react";
import { View, Pressable, Image, Alert, StyleSheet } from "react-native";
import { Emisora } from "../model/Type";
import {
  Text,
  IconButton,
  useTheme,
  ActivityIndicator,
} from "react-native-paper";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";

type ReproductorProps = {
  emisora: Emisora;
  setEmisora: React.Dispatch<React.SetStateAction<Emisora | undefined>>;
};

export default function Reproductor({ emisora, setEmisora }: ReproductorProps) {
  const tema = useTheme();

  const [reproduciendo, setReproduciendo] = useState<boolean | undefined>(
    false,
  );

  const [volumen, setVolumen] = useState(1);

  const radio = useRef(new Audio.Sound());

  const urlBandera = emisora.codigoPais
    ? `https://flagsapi.com/${emisora.codigoPais.toUpperCase()}/flat/32.png`
    : undefined;

  async function reproducir() {
    setReproduciendo(undefined);

    try {
      await radio.current.loadAsync(
        { uri: emisora.url },
        {
          shouldPlay: true,
          volume: volumen,
        },
      );

      setReproduciendo(true);
    } catch {
      setReproduciendo(false);
      Alert.alert("Error", "No se pudo reproducir la emisora");
    }
  }

  async function detenerReproduccion() {
    try {
      await radio.current.unloadAsync();
      setReproduciendo(false);
    } catch {
      Alert.alert("Error", "No se pudo detener la emisora");
    }
  }

  function playPulsado() {
    if (reproduciendo === false) {
      reproducir();
    } else if (reproduciendo === true) {
      detenerReproduccion();
    }
  }

  useEffect(() => {
    radio.current
      .getStatusAsync()
      .then((estado) => {
        if (estado.isLoaded) {
          return radio.current.setVolumeAsync(volumen);
        }
      })
      .catch(console.log);
  }, [volumen]);

  useEffect(() => {
    const sonido = radio.current;

    return () => {
      sonido.unloadAsync().catch(console.log);
    };
  }, []);

  return (
    <View style={styles.contenedor}>
      <Pressable style={styles.fondo} onPress={() => setEmisora(undefined)} />

      <View
        style={[
          styles.reproductor,
          {
            backgroundColor: tema.colors.elevation.level3,
          },
        ]}
      >
        <Image
          source={{ uri: emisora.icono }}
          resizeMode="contain"
          style={styles.imagen}
        />

        <Text variant="titleLarge" style={styles.nombre}>
          {emisora.nombre}
        </Text>

        <View style={styles.pais}>
          {urlBandera && (
            <Image
              source={{ uri: urlBandera }}
              style={{ width: 32, height: 24 }}
            />
          )}

          <Text>{emisora.pais}</Text>
        </View>

        {reproduciendo === undefined ? (
          <ActivityIndicator size="large" />
        ) : (
          <IconButton
            icon={reproduciendo ? "pause-circle" : "play-circle"}
            iconColor={tema.colors.primary}
            size={64}
            onPress={playPulsado}
          />
        )}

        <View style={styles.controlVolumen}>
          <IconButton icon="volume-low" size={20} />

          <Slider
            style={{ flex: 1 }}
            minimumValue={0}
            maximumValue={1}
            value={volumen}
            onValueChange={setVolumen}
            minimumTrackTintColor={tema.colors.primary}
            thumbTintColor={tema.colors.primary}
          />

          <IconButton icon="volume-high" size={20} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  fondo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  reproductor: {
    width: "100%",
    padding: 20,
    alignItems: "center",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    gap: 12,
  },
  imagen: {
    width: "80%",
    height: 240,
  },
  nombre: {
    textAlign: "center",
  },
  pais: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  controlVolumen: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
});
