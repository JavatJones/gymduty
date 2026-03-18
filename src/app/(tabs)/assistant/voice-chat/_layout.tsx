import { useTheme } from "@/src/themes/theme-context";
import { Stack } from "expo-router";

export default function VoiceChatLayout() {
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

          title: "Chat de voz",
        }}
      ></Stack.Screen>
    </Stack>
  );
}
