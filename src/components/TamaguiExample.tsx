import React from "react";
import { TamaguiProvider } from "@tamagui/core";
import { View, Text, Button } from "tamagui";
import config from "../../tamagui.config";

export default function TamaguiExample() {
  return (
    <TamaguiProvider config={config}>
      <View
        flex={1}
        alignItems="center"
        justifyContent="center"
        backgroundColor="$blue1"
      >
        <Text fontSize="$8" fontWeight="bold" color="$blue10" marginBottom="$4">
          Tamagui Example
        </Text>
        <Text fontSize="$4" color="$gray10" marginBottom="$8">
          Using Tamagui components
        </Text>
        <Button
          size="$4"
          theme="blue"
          onPress={() => alert("Tamagui button pressed!")}
        >
          Tamagui Button
        </Button>
      </View>
    </TamaguiProvider>
  );
}
