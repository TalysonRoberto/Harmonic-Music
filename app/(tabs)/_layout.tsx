import React from "react";
import { Tabs } from "expo-router";
import { Text, StyleSheet } from "react-native";
import { COLORS } from "../../lib/theme";

function TabLabel({ label, focused }: { label: string; focused: boolean }) {
  return (
    <Text style={[styles.label, focused && styles.labelFocused]}>
      {label}
    </Text>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.gold,
        tabBarInactiveTintColor: COLORS.white50,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarLabel: ({ focused }) => <TabLabel label="Home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="biblioteca"
        options={{
          title: "Biblioteca",
          tabBarLabel: ({ focused }) => <TabLabel label="Biblioteca" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarLabel: ({ focused }) => <TabLabel label="Perfil" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.dark900,
    borderTopColor: "rgba(255,255,255,0.08)",
    height: 72,
    paddingBottom: 12,
    paddingTop: 8,
  },
  label: {
    fontSize: 11,
    marginTop: 4,
    color: COLORS.white50,
  },
  labelFocused: {
    color: COLORS.gold,
    fontWeight: "600",
  },
});
