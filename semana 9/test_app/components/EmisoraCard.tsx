import React from "react";
import { FlatList } from "react-native";
import { Avatar, Card, Chip } from "react-native-paper";
import { Emisora } from "../model/Type";

type EmisoraCardProps = {
  emisora: Emisora;
  setEmisora: React.Dispatch<React.SetStateAction<Emisora | undefined>>;
};
const EmisoraCardLambda = ({ emisora, setEmisora }: EmisoraCardProps) => (
  <Card style={{ marginVertical: 6 }} onPress={() => setEmisora(emisora)}>
    <Card.Title title={emisora.nombre} subtitle={`${emisora.pais} (${emisora.idioma})`}
      left={() => <Avatar.Image size={44} source={{ uri: emisora.icono }} />} />
    <Card.Content>
      <FlatList data={emisora.tags} numColumns={4} scrollEnabled={false}
        showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={({ item }) => <Chip style={{ margin: 3 }}>{item}</Chip>} />
    </Card.Content>
  </Card>
);
const EmisoraCard = React.memo(EmisoraCardLambda,
  (prevProps, nextProps) => prevProps.emisora.id === nextProps.emisora.id);
export default EmisoraCard;
