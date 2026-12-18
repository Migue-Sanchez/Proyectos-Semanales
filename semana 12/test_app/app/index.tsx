import { Image, StyleSheet, View } from "react-native";
import React, { useEffect } from "react";
import { useRouter } from "expo-router";

export default function index() {
  const router = useRouter();

  function retrasarInicio() {
    const temporizador = setTimeout(
      () => router.replace("/tienda/inicio"),
      800,
    );
    return () => clearTimeout(temporizador);
  }

  useEffect(retrasarInicio, []);

  return (
    <View style={styles.contenedor}>
      <Image
        source={require("../assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 300,
    height: 500,
  },
});
