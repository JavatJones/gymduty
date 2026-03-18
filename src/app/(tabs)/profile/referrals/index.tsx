import React from "react";
import { ScrollView, View } from "react-native";

const DetailsUserPage = () => {
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        padding: 16,
        paddingTop: 24,
        gap: 50, //gap between items on scroll
      }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <View style={{ height: 100, width: 5, backgroundColor: "#000" }}></View>
    </ScrollView>
  );
};

export default DetailsUserPage;
