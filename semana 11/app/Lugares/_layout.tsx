import { Stack, useRouter } from "expo-router";
import { IconButton } from "react-native-paper";
import { useTema } from "@/hooks/useTema";

export default function _layout() {
  const tema = useTema();
  const router = useRouter();
  return <Stack screenOptions={{headerStyle: {backgroundColor: tema.colors.primary}, headerTintColor: tema.colors.onPrimary}}>
    <Stack.Screen name="index" options={{title: "Lugares del Mundo", headerRight: () => <IconButton icon="plus" iconColor={tema.colors.onPrimary} onPress={() => router.push("/Lugares/EditorLugar")}/>}} />
    <Stack.Screen name="DetalleLugar/[id]" options={{title: "Detalle del lugar"}} />
    <Stack.Screen name="EditorLugar" options={{title: "Editor de lugar", presentation: "modal"}} />
  </Stack>;
}
