import { useTheme } from "@/src/themes/theme-context";
import { Stack } from "expo-router";

export default function SettingsLayout() {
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

          title: "Settings",
        }}
      ></Stack.Screen>
    </Stack>
  );
}
