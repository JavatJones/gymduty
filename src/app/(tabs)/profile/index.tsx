import { useTheme } from "@/src/themes/theme-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

const ProfilePage = () => {
  const { theme } = useTheme();
  const router = useRouter();

  const profile_options = [
    {
      id: 1,
      titule: "Editar perfil",
      slug: "details",
      icon: "edit",
      route: "details",
      variant: theme.colors.primary,
    },
    {
      id: 2,
      titule: "Cambiar contraseña",
      slug: "change_password",
      icon: "shield",
      route: "change-password",
      variant: theme.colors.primary,
    },
  ];

  const referrals_options = [
    {
      id: 1,
      titule: "Referidos y cupones",
      slug: "referrals",
      icon: "discount",
      route: "referrals",
      variant: theme.colors.primary,
    },
  ];

  const settings_options = [
    {
      id: 0,
      titule: "Notificaciones",
      slug: "notification_settings",
      icon: "notification-clear-all",
      route: "notifications",
      variant: theme.colors.primary,
    },
    {
      id: 1,
      titule: "Guia de uso",
      slug: "change_password",
      icon: "information",
      route: "guide",
      variant: theme.colors.primary,
    },
    {
      id: 2,
      titule: "Términos y condiciones",
      slug: "tems_conditions",
      icon: "newspaper-variant-outline",
      route: "terms-conditions",
      variant: theme.colors.primary,
    },
    {
      id: 3,
      titule: "Aviso de privacidad",
      slug: "advice",
      icon: "account-lock",
      route: "advice",
      variant: theme.colors.primary,
    },
    {
      id: 4,
      titule: "Eliminar cuenta",
      slug: "delete_account",
      icon: "delete",
      route: "delete-account",
      variant: theme.colors.error,
    },
  ];

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        padding: 16,
        gap: 45,
      }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      {/* Info user */}
      <View
        style={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          gap: 16,
          padding: 16,
          paddingVertical: 20,
          borderRadius: 16,
          backgroundColor: theme.colors.highlight,
        }}
      >
        {/* Icon Name */}
        <View
          style={{
            height: 65,
            width: 65,
            borderRadius: 999,
            position: "relative",
            justifyContent: "center",
            alignItems: "center",

            backgroundColor: theme.colors.primary,
            shadowColor: theme.colors.primary,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 8,
          }}
        >
          <Text
            style={{
              position: "absolute",
              color: theme.colors.highlight,
              fontSize: 24,
            }}
          >
            MK
          </Text>
        </View>

        {/* Texts */}
        <View
          style={{
            flex: 1,
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 3,
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              fontSize: 21,
              fontWeight: "700",
              letterSpacing: -0.35,
              color: theme.colors.text,
            }}
          >
            Mike Mentzer
          </Text>
          <Text
            numberOfLines={1}
            style={{
              fontSize: 14,
              fontWeight: "400",
              letterSpacing: 1.1,
              color: theme.colors.subtext,
            }}
          >
            mike.mentzer@gmail.com
          </Text>
        </View>
      </View>

      {/* Profile details */}
      <View
        style={{
          gap: 15,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "400",
            letterSpacing: 1.35,
            color: theme.colors.subtext,
            textTransform: "uppercase",
          }}
        >
          Mi cuenta
        </Text>
        <View
          style={{
            backgroundColor: theme.colors.highlight,
            borderRadius: 16,
          }}
        >
          {profile_options.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() =>
                router.push(`/(tabs)/profile/${item.route}` as any)
              }
              style={{
                flex: 1,
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 16,
                }}
              >
                <MaterialIcons
                  name={item.icon as any}
                  size={24}
                  color={theme.colors.title}
                  style={{
                    marginRight: 12,
                  }}
                ></MaterialIcons>
                <Text
                  numberOfLines={1}
                  style={{
                    fontSize: 16,
                    fontWeight: "500",
                    letterSpacing: -0.35,
                    flex: 1,
                    color: theme.colors.title,
                  }}
                >
                  {item.titule}
                </Text>
                <MaterialIcons
                  name={"arrow-forward-ios"}
                  size={20}
                  color={theme.colors.title}
                  style={{
                    marginLeft: 12,
                  }}
                ></MaterialIcons>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Referidos */}
      <View
        style={{
          gap: 15,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "400",
            letterSpacing: 1.35,
            color: theme.colors.subtext,
            textTransform: "uppercase",
          }}
        >
          Referidos
        </Text>
        <View
          style={{
            backgroundColor: theme.colors.highlight,
            borderRadius: 16,
          }}
        >
          {referrals_options.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() =>
                router.push(`/(tabs)/profile/${item.route}` as any)
              }
              style={{
                flex: 1,
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 16,
                }}
              >
                <MaterialIcons
                  name={item.icon as any}
                  size={24}
                  color={theme.colors.title}
                  style={{
                    marginRight: 12,
                  }}
                ></MaterialIcons>
                <Text
                  numberOfLines={1}
                  style={{
                    fontSize: 16,
                    fontWeight: "500",
                    letterSpacing: -0.35,
                    flex: 1,
                    color: theme.colors.title,
                  }}
                >
                  {item.titule}
                </Text>
                <MaterialIcons
                  name={"arrow-forward-ios"}
                  size={20}
                  color={theme.colors.title}
                  style={{
                    marginLeft: 12,
                  }}
                ></MaterialIcons>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Configuraciones */}
      <View
        style={{
          gap: 15,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "400",
            letterSpacing: 1.35,
            color: theme.colors.subtext,
            textTransform: "uppercase",
          }}
        >
          Ajustes
        </Text>
        <View
          style={{
            backgroundColor: theme.colors.highlight,
            borderRadius: 16,
          }}
        >
          {settings_options.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() =>
                router.push(`/(tabs)/profile/${item.route}` as any)
              }
              style={{
                flex: 1,
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 16,
                }}
              >
                <MaterialCommunityIcons
                  name={item.icon as any}
                  size={24}
                  color={theme.colors.title}
                  style={{
                    marginRight: 12,
                  }}
                ></MaterialCommunityIcons>
                <Text
                  numberOfLines={1}
                  style={{
                    fontSize: 16,
                    fontWeight: "500",
                    letterSpacing: -0.35,
                    flex: 1,
                    color: theme.colors.title,
                  }}
                >
                  {item.titule}
                </Text>
                <MaterialIcons
                  name={"arrow-forward-ios"}
                  size={20}
                  color={theme.colors.title}
                  style={{
                    marginLeft: 12,
                  }}
                ></MaterialIcons>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfilePage;
