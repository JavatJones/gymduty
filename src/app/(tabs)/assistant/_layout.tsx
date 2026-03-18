import { useTheme } from "@/src/themes/theme-context";
import { Stack, useRouter } from "expo-router";

export default function AssistantLayout() {
  const { theme } = useTheme();
  const router = useRouter();
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        contentStyle: { backgroundColor: theme.colors.background },
        headerTransparent: true,
        headerLargeTitleShadowVisible: true,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Asistente virtual",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: true,
          headerLargeTitleShadowVisible: true,
          headerTitleStyle: { color: theme.colors.title },
          unstable_headerLeftItems: () => [
            {
              type: "button",
              label: "test",
              onPress: () => router.push("/(tabs)/assistant/settings"),
              icon: { name: "gearshape", type: "sfSymbol" },
            },
          ],
          unstable_headerRightItems: () => [
            {
              type: "button",
              label: "test",
              onPress: () =>
                router.push({
                  pathname: "/(tabs)/assistant/chat",
                  params: { chatId: undefined },
                }),
              icon: { name: "bubble.and.pencil", type: "sfSymbol" },
            },
            {
              type: "button",
              label: "test",
              onPress: () => router.push("/(tabs)/assistant/voice-chat"),
              icon: { name: "waveform", type: "sfSymbol" },
            },
          ],
        }}
      ></Stack.Screen>

      {/* Call ai */}
      <Stack.Screen
        name="voice-chat"
        options={{
          title: "Chat de voz",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      {/* Chat ai */}
      <Stack.Screen
        name="chat"
        options={{
          title: "Chat de texto",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      {/* Settings ai */}
      <Stack.Screen
        name="settings"
        options={{
          title: "Configuraciones de asistente",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          presentation: "modal",
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>
    </Stack>
  );
}
