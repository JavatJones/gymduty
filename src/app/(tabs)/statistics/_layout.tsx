import { useTheme } from "@/src/themes/theme-context";
import { Stack } from "expo-router";

export default function ChartsLayout() {
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
        headerTransparent: true,
        headerLargeTitleShadowVisible: true,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Mis estadisticas",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: true,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>
    </Stack>
  );
}
