import { StyleSheet, View } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import { Badge, Icon } from "react-native-paper";
import { useTema } from "@/hooks/useTema";
import { useCarrito } from "@/store/CarritoStore";

export default function _layout() {
  const tema = useTema();
  const { carrito } = useCarrito();
  const cantidad = carrito.productos.length;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: tema.colors.primary,
        tabBarInactiveTintColor: tema.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: tema.colors.surface,
          borderTopColor: tema.colors.outline,
        },
      }}
    >
      <Tabs.Screen
        name="inicio"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, size }) => (
            <Icon source="home-outline" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="carrito"
        options={{
          title: "Carrito",
          tabBarIcon: ({ color, size }) => (
            <View>
              <Icon source="cart-outline" color={color as string} size={size} />
              {cantidad > 0 && (
                <Badge
                  size={16}
                  style={[
                    styles.badge,
                    {
                      backgroundColor: tema.colors.tertiary,
                      color: tema.colors.onTertiary,
                    },
                  ]}
                >
                  {cantidad}
                </Badge>
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="soporte"
        options={{
          title: "Soporte técnico",
          headerShown: true,
          headerStyle: { backgroundColor: tema.colors.primary },
          headerTintColor: "white",
          tabBarIcon: ({ color, size }) => (
            <Icon source="face-agent" color={color as string} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
  },
});
