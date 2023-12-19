import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import  MaterialIcons  from 'react-native-vector-icons/MaterialIcons';
import { colors, SCREEN_WIDTH } from "../constants/appStyles";

export default function SettingsCell(props) {
  return (
    <View
      style={{
        width:SCREEN_WIDTH,
        borderColor: "#9c9c9c",
        borderBottomWidth: 0.6,
        padding: 15,
        ...props.style,
      }}
    >
       <TouchableOpacity onPress={props.onPress}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={{ fontSize: 16, color: props.red ? "red" : "#fff" }}>
          {props.title}
        </Text>
        <TouchableOpacity onPress={props.onPress}
          style={{
            width: 30,
            height: 30,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 30,
          }}
        >
          <MaterialIcons name="keyboard-arrow-right" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>
      </TouchableOpacity>
    </View>
  );
}
