import { useTheme } from "@/src/themes/theme-context";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { VectorIcon } from "expo-router";
import { NativeTabs } from "expo-router/unstable-native-tabs";

export default function TabLayout() {
  const { theme } = useTheme();

  return (
    <NativeTabs
      iconColor={{
        default: theme.colors.title,
        selected: theme.colors.primary,
      }}
    >
      <NativeTabs.Trigger role="search" name="home">
        <NativeTabs.Trigger.Label hidden></NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={<VectorIcon family={FontAwesome6} name="dumbbell" />}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label hidden></NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={<VectorIcon family={FontAwesome6} name="user-large" />}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="assistant">
        <NativeTabs.Trigger.Label hidden></NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={<VectorIcon family={FontAwesome6} name="robot" />}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="statistics">
        <NativeTabs.Trigger.Label hidden></NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={<VectorIcon family={FontAwesome6} name="chart-simple" />}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
