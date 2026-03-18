import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

// Importamos tu Provider y el Hook del tema
import "@/src/app/globals.css";
import { ThemeProvider, useTheme } from "@/src/themes/theme-context";

// Evita que el Splash Screen se oculte automáticamente
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // 1. Carga de Fuentes (puedes añadir fuentes personalizadas aquí)
  const [loaded, error] = useFonts({
    // Si quisieras una variante específica de San Francisco, la declararías aquí
    // 'SF-Pro': require('@/assets/fonts/SF-Pro.ttf'),
  });

  // 2. Efecto para ocultar el Splash Screen cuando todo esté listo
  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  // Si hubo un error cargando o aún no carga, no renderizamos nada (mantiene el Splash)
  if (!loaded && !error) {
    return null;
  }

  return (
    <ThemeProvider>
      <LayoutContent />
    </ThemeProvider>
  );
}

// Componente interno para tener acceso al contexto del tema si fuera necesario
function LayoutContent() {
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: theme.colors.background },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontWeight: "400",
          // 'System' en iOS usará automáticamente San Francisco
          fontFamily: "System",
        },
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerTitle: "Dev Mode",
        }}
      />

      <Stack.Screen
        name="(tabs)"
        options={{
          headerTitle: "Tabulador",
        }}
      />

      <Stack.Screen
        name="(auth)"
        options={{
          headerTitle: "auth",
        }}
      />
      <Stack.Screen
        name="(onboarding)"
        options={{
          headerTitle: "onbording",
        }}
      />
    </Stack>
  );
}
