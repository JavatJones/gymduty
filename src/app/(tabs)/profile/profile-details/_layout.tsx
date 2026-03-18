import { useTheme } from "@/src/themes/theme-context";
import { Stack } from "expo-router";

export default function ChatLayout() {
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
          headerShown: false,

          title: "Detalles de perfil",
        }}
      ></Stack.Screen>
    </Stack>
  );
}
