import { StyleSheet, View } from "react-native";
import React from "react";
import { Icon, Text } from "react-native-paper";
import { useTema } from "@/hooks/useTema";

export default function soporte() {
  const tema = useTema();
  return (
    <View
      style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
    >
      <Icon source="face-agent" size={64} color={tema.colors.primary} />
      <Text variant="titleMedium">Soporte técnico</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
});
