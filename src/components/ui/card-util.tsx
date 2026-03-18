import { useTheme } from "@/src/themes/theme-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image } from "expo-image";
import React from "react";
import { ImageSourcePropType, Pressable, Text, View } from "react-native";

interface CardProps {
  title?: string;
  subtitle?: string;
  imageSource?: ImageSourcePropType;
  //actions
  onPress?: () => void;
}

const CardUtil = ({
  title = "Titulo",
  subtitle = "Sub Titulo",
  imageSource = require("@/src/assets/images/placeholder.png"),
  onPress = () => console.log("Card pressed:", title),
}: CardProps) => {
  const { theme } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: "column",
        flex: 1,
      }}
    >
      <Image
        source={imageSource}
        contentFit="cover"
        style={{
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          height: 165,
          backgroundColor: theme.colors.secondary,
        }}
      ></Image>
      <View
        style={{
          flexDirection: "row",
          flex: 1,
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: theme.colors.highlight,
          padding: 16,
          borderBottomRightRadius: 16,
          borderBottomLeftRadius: 16,
        }}
      >
        <View
          style={{
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            gap: 2.5,
          }}
        >
          <Text
            style={{
              color: theme.colors.subtitle,
              textAlign: "left",
              fontSize: 24,
              fontWeight: "600",
            }}
          >
            {title}
          </Text>
          <Text
            style={{
              color: theme.colors.subtitle,
              textAlign: "right",
              fontWeight: "300",
              fontSize: 16,
            }}
          >
            {subtitle}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <MaterialIcons
            name="arrow-forward-ios"
            size={24}
            color={theme.colors.subtitle}
          ></MaterialIcons>
        </View>
      </View>
    </Pressable>
  );
};

export default CardUtil;
