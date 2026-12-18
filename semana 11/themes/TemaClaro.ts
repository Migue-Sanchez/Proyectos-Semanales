import { MD3LightTheme, MD3Theme } from "react-native-paper";

export const TemaClaro: MD3Theme = {
  ...MD3LightTheme,
  roundness: 2,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#2196f3",
    secondary: "#2196f3",
    background: "#f0f2f5",
    surface: "#f8fafc",
    onSurfaceDisabled: "#90a4ae",
    outlineVariant: "#e3edf7",
  },
};
