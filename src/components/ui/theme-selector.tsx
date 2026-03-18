import { ThemeMode, useTheme } from "@/src/themes/theme-context"; // Asegúrate de que la ruta sea correcta
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface ThemeOption {
  id: ThemeMode;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  slug: string;
}

export const ThemeSelector: React.FC = () => {
  // Extraemos todo del contexto global
  const { mode, setMode, theme } = useTheme();

  const options: ThemeOption[] = [
    { id: "auto", icon: "brightness-auto", label: "Auto", slug: "auto" },
    { id: "light", icon: "white-balance-sunny", label: "Claro", slug: "light" },
    { id: "dark", icon: "moon-waning-crescent", label: "Oscuro", slug: "dark" },
  ];

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.highlight }]}
    >
      {options.map((opt) => {
        const isActive = mode === opt.id;

        return (
          <Pressable
            key={opt.id}
            onPress={() => setMode(opt.id)}
            style={({ pressed }) => [
              styles.button,
              {
                // Si está activo, usa el color primario del tema
                backgroundColor: isActive
                  ? theme.colors.primary
                  : "transparent",
                // Efecto de feedback táctil
              },
            ]}
          >
            <MaterialCommunityIcons
              name={opt.icon}
              size={24}
              color={isActive ? theme.colors.title : theme.colors.title}
            />
            <Text
              style={[
                styles.label,
                {
                  color: isActive ? theme.colors.title : theme.colors.title,
                },
              ]}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 16,
    padding: 4,
    marginTop: 10,
    // Sutil separación para que no se pegue a los bordes
    marginHorizontal: 2,
  },
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    letterSpacing: -0.35,
  },
});
