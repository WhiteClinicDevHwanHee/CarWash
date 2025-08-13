import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import NativeWindExample from "./src/components/NativeWindExample";
import TamaguiExample from "./src/components/TamaguiExample";

export default function App() {
  const [activeTab, setActiveTab] = useState<"nativewind" | "tamagui">(
    "nativewind"
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wash App</Text>
        <Text style={styles.subtitle}>
          React Native + Tamagui + NativeWind + TypeScript
        </Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "nativewind" && styles.activeTab]}
          onPress={() => setActiveTab("nativewind")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "nativewind" && styles.activeTabText,
            ]}
          >
            NativeWind
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "tamagui" && styles.activeTab]}
          onPress={() => setActiveTab("tamagui")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "tamagui" && styles.activeTabText,
            ]}
          >
            Tamagui
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {activeTab === "nativewind" ? (
          <NativeWindExample />
        ) : (
          <TamaguiExample />
        )}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#64748b",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#3b82f6",
  },
  tabText: {
    fontSize: 16,
    color: "#64748b",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#3b82f6",
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
});
