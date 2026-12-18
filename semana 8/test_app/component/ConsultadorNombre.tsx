import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";

type ConsultadorNombreProp = {
  onConsultar: (nombre: string) => void;
  bloqueado: boolean;
};

export default function ConsultadorNombre({
  onConsultar,
  bloqueado,
}: ConsultadorNombreProp) {
  //----variables de estado----////
  const [nombre, setNombre] = useState("");

  return (
    <View style={styles.principal}>
      <TextInput
        style={[styles.cuadroTexto, bloqueado && { opacity: 0.4 }]}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Escribe un nombre"
        readOnly={bloqueado ? true : false}
      />
      <Pressable
        style={(p) => [styles.boton, p.pressed && styles.botonPulsado]}
        onPress={() => onConsultar(nombre)}
        disabled={bloqueado ? true : false}
      >
        <Text style={styles.textoBoton}>Consultar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  principal: {
    padding: 20,
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },
  cuadroTexto: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderColor: "#D1D5DB",
    borderWidth: 1,
    fontSize: 16,
    color: "#111827",
  },
  boton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  botonPulsado: {
    backgroundColor: "#1E40AF",
    opacity: 0.85,
  },
  textoBoton: {
    color: "white", // Las propiedades de texto van aquí
    fontSize: 16,
    fontWeight: "600",
  },
  opacidad: {
    opacity: 0.4,
  },
});
