import { useTheme } from "@/src/themes/theme-context";
import { Stack } from "expo-router";

export default function HomeLayout() {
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
          title: "GymAi",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: false,
          headerLargeTitleEnabled: true,
          headerTitleStyle: { color: theme.colors.title },

          unstable_headerRightItems: () => [
            {
              type: "button",
              label: "test",
              onPress: () => console.log("New chat"),
              icon: {
                name: "plus",
                type: "sfSymbol",
              },
            },
          ],
        }}
      ></Stack.Screen>
    </Stack>
  );
}
