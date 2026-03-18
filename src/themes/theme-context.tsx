import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Appearance } from "react-native";
import { darkTheme, lightTheme } from "./themes";

export type ThemeMode = "light" | "dark" | "auto";

interface ThemeContextType {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  currentTheme: "light" | "dark";
  theme: typeof lightTheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mode, setModeState] = useState<ThemeMode>("auto");
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">(
    Appearance.getColorScheme() === "light" ? "light" : "dark",
  );

  useEffect(() => {
    // Cargar caché al inicio
    AsyncStorage.getItem("@user_theme_mode").then((saved) => {
      if (saved) setModeState(saved as ThemeMode);
    });

    // Listener para cambios de sistema
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemTheme(colorScheme === "light" ? "light" : "dark");
    });

    return () => subscription.remove();
  }, []);

  const setMode = async (newMode: ThemeMode) => {
    // IMPORTANTE: Actualizar el estado de React primero para UI inmediata
    setModeState(newMode);
    try {
      await AsyncStorage.setItem("@user_theme_mode", newMode);
    } catch (e) {
      console.error(e);
    }
  };

  // Determinamos el tema activo en cada renderizado
  const activeThemeName = mode === "auto" ? systemTheme : mode;

  // Memorizamos el objeto theme para que cambie solo cuando cambie activeThemeName
  const theme = useMemo(
    () => (activeThemeName === "dark" ? darkTheme : lightTheme),
    [activeThemeName],
  );

  return (
    <ThemeContext.Provider
      value={{ mode, setMode, currentTheme: activeThemeName, theme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme debe usarse dentro de ThemeProvider");
  return context;
};
