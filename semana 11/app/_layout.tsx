import { Tabs } from "expo-router";
import { Icon, PaperProvider } from "react-native-paper";
import { useTema } from "../hooks/useTema";

export default function _layout() {
  const tema = useTema();
  return (
    <PaperProvider theme={tema}>
      <Tabs screenOptions={{ tabBarActiveTintColor: tema.colors.primary, tabBarInactiveTintColor: tema.colors.onSurfaceDisabled, tabBarStyle: {backgroundColor: tema.colors.surface} }}>
        <Tabs.Screen name="Lugares" options={{title: "Lugares", headerShown: false, tabBarIcon: ({color,size}) => <Icon source="earth" color={color} size={size}/>}} />
        <Tabs.Screen name="Quiz" options={{title: "Quiz", headerShown: false, tabBarIcon: ({color,size}) => <Icon source="brain" color={color} size={size}/>}} />
        <Tabs.Screen name="Consejos" options={{title: "Consejos", headerStyle: {backgroundColor: "#f9a825"}, headerTintColor: "white", tabBarIcon: ({color,size}) => <Icon source="lightbulb-on-outline" color={color} size={size}/>}} />
      </Tabs>
    </PaperProvider>
  );
}
