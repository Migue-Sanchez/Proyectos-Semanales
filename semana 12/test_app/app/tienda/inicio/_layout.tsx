import React from "react";
import { useRouter } from "expo-router";
import { Drawer } from "expo-router/drawer";
import MenuCategorias from "@/components/MenuCategorias";
import { useTema } from "@/hooks/useTema";

export default function _layout() {
  const router = useRouter();
  const tema = useTema();
  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: tema.colors.surface },
      }}
      drawerContent={({ navigation }) => (
        <MenuCategorias
          onSelect={(categoria) => {
            navigation.closeDrawer();
            router.push(`/tienda/inicio/categoria/${categoria}`);
          }}
        />
      )}
    >
      <Drawer.Screen name="(stack)" />
    </Drawer>
  );
}
