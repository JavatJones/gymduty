import React from "react";
import { ScrollView } from "react-native";

const VoiceChatAssistantAi = () => {
  return (
    <ScrollView
      style={{ flex: 1 }} // fit all scree
      contentContainerStyle={{
        padding: 16,
        gap: 5, //gap between items on scroll
      }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      {/* Content */}
    </ScrollView>
  );
};

export default VoiceChatAssistantAi;
