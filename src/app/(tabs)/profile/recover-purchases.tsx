import { useTheme } from "@/src/themes/theme-context";
import React from "react";
import { ScrollView, View } from "react-native";

const RecoverPurchasesPage = () => {
  const { theme } = useTheme();

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        padding: 16,
        gap: 50, //gap between items on scroll
      }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <View style={{ height: 100, width: 5, backgroundColor: "#000" }}></View>
    </ScrollView>
  );
};
export default RecoverPurchasesPage;
