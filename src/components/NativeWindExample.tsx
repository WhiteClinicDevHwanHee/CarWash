import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styled } from "nativewind/styled";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export default function NativeWindExample() {
  return (
    <StyledView className="flex-1 items-center justify-center bg-blue-50">
      <StyledText className="text-2xl font-bold text-blue-600 mb-4">
        NativeWind Example
      </StyledText>
      <StyledText className="text-gray-600 mb-8">
        Using Tailwind CSS classes
      </StyledText>
      <StyledTouchableOpacity
        className="bg-blue-500 px-6 py-3 rounded-lg"
        onPress={() => alert("NativeWind button pressed!")}
      >
        <StyledText className="text-white font-semibold text-base">
          NativeWind Button
        </StyledText>
      </StyledTouchableOpacity>
    </StyledView>
  );
}
