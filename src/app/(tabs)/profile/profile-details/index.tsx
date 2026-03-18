import React from "react";
import { ScrollView, Text } from "react-native";

const ChatAssistantAi = () => {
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

      <Text>aaa</Text>
    </ScrollView>
  );
};

export default ChatAssistantAi;
