import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Pais } from "../model/Pais";

type VisorPaisProp = {
  pais: Pais;
};

export default function VisorPais({ pais }: VisorPaisProp) {
  return (
    <View style={styles.principal}>
      <View style={styles.secundario}>
        <Image
          style={styles.immagen}
          source={{
            uri: `https://flagsapi.com/${pais.country_id}/shiny/64.png`,
          }}
        ></Image>
      </View>

      <View style={styles.ternario}>
        <Text style={styles.pais}>{pais.nombre}</Text>
        <Text style={styles.probabilidad}>
          Probabilidad:
          {(pais.probability * 100).toFixed(0) + "%"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  principal: {
    flexDirection: "row",
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: "white",
  },
  secundario: {
    height: 64,
    width: 48,
    backgroundColor: "#EEE",
    borderRadius: 4,
    marginRight: 12,
  },
  ternario: {
    flexDirection: "column",
  },
  pais: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  probabilidad: {
    fontSize: 14,
    color: "#555",
    marginTop: 2,
    textAlign: "center",
  },
  immagen: {
    width: 48,
    height: 68,
  },
});
