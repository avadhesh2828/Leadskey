import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function RoundButton(props) {
  let textColor = props.dark ? "#fff" : "#000";
  let hollowSet = {};
  if (props.hollow) {
    hollowSet["borderColor"] = props.color;
    textColor = props.color;
    hollowSet["borderWidth"] = 1;
  }

  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={[{
        backgroundColor: props.hollow ? "#fff" : props.color,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 5,
        padding: 5,
        margin: 10,
        width: "auto",
        elevation: 8,
        ...hollowSet,
      },props.style]}
    >
      <Text
        style={[{ color: textColor, fontWeight: props.bold ? "bold" : "100" },props.textStyle]}
      >
        {props.buttonText}
      </Text>
    </TouchableOpacity>
  );
}
