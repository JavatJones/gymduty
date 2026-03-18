import CardLiquid from "@/src/components/ui/card-liquid";
import { BasicCalendar } from "@/src/components/ui/minimalist-calendar";
import { userWorkouts } from "@/src/data/workouts";
import { useTheme } from "@/src/themes/theme-context";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { format } from "date-fns";
import { es } from "date-fns/locale"; // Opcional para idioma español
import { router } from "expo-router";
import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

const HomePage = () => {
  const { theme } = useTheme();

  const date = new Date();
  const fixDate = format(date, "d MMMM yyyy", { locale: es });

  /* direct_access */
  const direct_access = [
    {
      id: 1,
      name: "Historial deportivo entrenamiento sexual",
      icon: (
        <MaterialCommunityIcons
          color={theme.colors.background}
          name="chart-arc"
          size={42}
        ></MaterialCommunityIcons>
      ),
      onPress: () => router.push("/(tabs)/profile"),
    },
    {
      id: 2,
      name: "Historial deportivo",
      icon: (
        <Octicons
          color={theme.colors.background}
          name="history"
          size={42}
        ></Octicons>
      ),
      onPress: () => router.push("/(tabs)/profile"),
    },
    {
      id: 3,
      name: "Historial deportivo",
      icon: (
        <MaterialCommunityIcons
          color={theme.colors.background}
          name="chart-arc"
          size={42}
        ></MaterialCommunityIcons>
      ),
      onPress: () => router.push("/(tabs)/profile"),
    },
    {
      id: 4,
      name: "Historial deportivo",
      icon: (
        <MaterialCommunityIcons
          color={theme.colors.background}
          name="chart-arc"
          size={42}
        ></MaterialCommunityIcons>
      ),
      onPress: () => router.push("/(tabs)/profile"),
    },
    {
      id: 5,
      name: "Historial deportivo",
      icon: (
        <MaterialCommunityIcons
          color={theme.colors.background}
          name="chart-arc"
          size={42}
        ></MaterialCommunityIcons>
      ),
      onPress: () => router.push("/(tabs)/profile"),
    },
  ];

  return (
    <ScrollView
      style={{ flex: 1 }} // fit all scree
      contentContainerStyle={{
        paddingTop: 24,
        padding: 16,
        gap: 50, //gap between items on scroll
      }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      {/* Calendar */}

      <BasicCalendar workoutDatesUser={userWorkouts}></BasicCalendar>

      {/* Ads section */}
      <CardLiquid
        title="Registrar entrenamiento"
        color={theme.colors.background}
      ></CardLiquid>
      {/* Main actions */}
      <View
        style={{
          flex: 1,
          flexDirection: "column",
          gap: 16,
        }}
      >
        {/* main */}
        <View style={{ flex: 1, flexDirection: "row", gap: 20 }}>
          <View
            style={{
              flex: 1,
              flexDirection: "column",
              gap: 16,
              padding: 24,
              backgroundColor: theme.colors.highlight,
              justifyContent: "flex-start",
              alignItems: "center",
              borderRadius: 16,
              borderWidth: 1,
              borderColor: theme.colors.primary,

              shadowColor: theme.colors.primary,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 8,
            }}
          >
            <MaterialCommunityIcons
              name="dumbbell"
              size={48}
              color={theme.colors.text}
            />
            <Text
              style={{
                fontSize: 16,
                textAlign: "center",
                fontWeight: "700",
                letterSpacing: -0.5,
                color: theme.colors.text,
              }}
            >
              {"Nuevo entrenamiento".split(" ").join("\n")}
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: "column",
              gap: 16,
              padding: 24,
              backgroundColor: theme.colors.primary,
              justifyContent: "flex-start",
              alignItems: "center",
              borderRadius: 16,
              borderWidth: 1,
              borderColor: theme.colors.primary,

              shadowColor: theme.colors.primary,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 8,
            }}
          >
            <Octicons
              name="history"
              size={48}
              color={theme.colors.background}
            />
            <Text
              style={{
                fontSize: 16,
                textAlign: "center",
                fontWeight: "700",
                letterSpacing: -0.5,
                color: theme.colors.background,
              }}
            >
              {"Historial deportivo".split(" ").join("\n")}
            </Text>
          </View>
        </View>
      </View>

      {/* Quick actions */}
      <View
        style={{
          flexDirection: "column",
          gap: 32,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            textAlign: "left",
            fontWeight: "700",
            letterSpacing: -0.5,
            color: theme.colors.text,
          }}
        >
          Accesos directos
        </Text>

        {/* lista de items */}

        <View
          style={{
            width: "100%",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "flex-start",
            gap: 24,
          }}
        >
          {direct_access.map((item, index) => (
            <Pressable
              key={index}
              onPress={item.onPress}
              style={{
                overflow: "visible",
                flexDirection: "column",
                gap: 8,
                justifyContent: "flex-start",
                alignItems: "center",
                flexGrow: 1,
                flexShrink: 0,
                flexBasis: "48%",
                maxWidth: "45%",
              }}
            >
              <View
                style={{
                  overflow: "visible",
                  position: "relative",
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: theme.colors.primary,
                  shadowColor: theme.colors.primary,
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.8,
                  shadowRadius: 8,
                }}
              >
                <View
                  style={{
                    position: "absolute",
                  }}
                >
                  {item.icon}
                </View>
              </View>

              <Text
                style={{
                  fontSize: 14,
                  color: theme.colors.subtext,
                  textAlign: "center",
                  fontWeight: 500,
                  letterSpacing: 0.8,
                }}
              >
                {item.name.split(" ").join("\n")}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default HomePage;
