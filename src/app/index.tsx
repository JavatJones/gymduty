import Icons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../themes/theme-context";

export default function Index() {
  const { theme } = useTheme();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding: 16,
      }}
    >
      <Text style={{ fontSize: 24, color: theme.colors.title }}>
        Config de dev mode...
      </Text>

      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/home")}
          style={{
            width: "100%",
            backgroundColor: theme.colors.primary,
            borderRadius: 999,
            padding: 16,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 3,
            shadowColor: theme.colors.primary,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 8,
            // Android
            elevation: 1,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              color: theme.colors.subtitle,
            }}
          >
            Iniciar
          </Text>
          <Icons
            name="arrow-forward-ios"
            size={20}
            color={theme.colors.subtitle}
          ></Icons>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
