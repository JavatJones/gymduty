import React from "react";
import { ScrollView } from "react-native";

const StatsPage = () => {
  return (
    <ScrollView
      style={{ flex: 1 }} // fit all scree
      contentContainerStyle={{
        padding: 16,
        gap: 50, //gap between items on scroll
      }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      {/* Content */}
    </ScrollView>
  );
};

export default StatsPage;
