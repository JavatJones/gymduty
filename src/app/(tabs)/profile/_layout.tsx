import { useTheme } from "@/src/themes/theme-context";
import { Stack } from "expo-router";

export default function ProfileLayout() {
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
          title: "Mi perfil",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: true,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="details"
        options={{
          title: "Detalles de cuenta",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="payment-methods"
        options={{
          title: "Referidos",
          headerShown: false,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="referrals"
        options={{
          title: "Referidos",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="change-password"
        options={{
          title: "Cambiar contraseña",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="delete-account"
        options={{
          title: "Borrar cuenta",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="language"
        options={{
          title: "Lenguaje",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="notifications"
        options={{
          title: "Notificaciones",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="guide"
        options={{
          title: "Guia de uso",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="recover-purchases"
        options={{
          title: "Recuperar compras",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="theme-selector"
        options={{
          title: "Selector de tema",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="advice"
        options={{
          title: "Aviso de privacidad",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>

      <Stack.Screen
        name="terms-conditions"
        options={{
          title: "Términos y condiciones",
          headerShown: true,
          headerBackButtonDisplayMode: "minimal",
          headerBackVisible: true,
          headerLargeTitleEnabled: false,
          headerTitleStyle: { color: theme.colors.title },
        }}
      ></Stack.Screen>
    </Stack>
  );
}
