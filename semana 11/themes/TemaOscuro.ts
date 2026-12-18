import { MD3DarkTheme, MD3Theme } from "react-native-paper";

export const TemaOscuro: MD3Theme = {
  ...MD3DarkTheme,
  roundness: 2,
  colors: {
    ...MD3DarkTheme.colors,
    primary: "#64b5f6",
    secondary: "#42a5f5",
    background: "#151b23",
    surface: "#202b38",
    onSurfaceDisabled: "#718096",
    outlineVariant: "#344454",
  },
};
