import { useTheme } from "@/src/themes/theme-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image } from "expo-image";
import React from "react";

import { ImageSourcePropType, Pressable, Text, View } from "react-native";

interface CardLiquidProps {
  height?: number;
  color?: string;
  imageSource?: ImageSourcePropType;
  title?: string;
  onPress?: () => void;
}

const CardLiquid = ({
  title = "Titulo",
  height = 110,
  color = "#000",
  imageSource = require("@/src/assets/images/pexels-jonathanborba-27810155.jpg"),
  onPress = () => console.log("Card pressed:", title),
}: CardLiquidProps) => {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        height: height,
        position: "relative",
      }}
    >
      <Image
        source={imageSource}
        alt="xd"
        contentFit="cover"
        style={{
          flex: 1,
          position: "absolute",
          height: height,
          width: "100%",
          borderRadius: 16,
        }}
      ></Image>
      <View
        style={{
          flexDirection: "row",
          height: height,
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
          padding: 16,
          borderRadius: 16,
        }}
      >
        <Text
          style={{
            fontWeight: "400",
            letterSpacing: 0.95,
            fontSize: 18,
            color: color,
          }}
        >
          {title}
        </Text>
        <MaterialIcons
          name="arrow-forward-ios"
          size={42}
          color={color}
        ></MaterialIcons>
      </View>
    </Pressable>
  );
};

export default CardLiquid;
