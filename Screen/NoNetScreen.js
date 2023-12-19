import React,{useState} from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image
} from "react-native";
import  Feather  from 'react-native-vector-icons/Feather';
import { colors } from "../constants/appStyles";


export default function NoNetScreen(props) {
  
  return (
    <View style={{ flex: 1, width: "100%",backgroundColor:colors.background, }}>
      
        {/* <View>
          <Text style={{ fontSize: 28, textAlign: "center" }}>{"Login"}</Text>
          <Text
            style={{
              fontSize: 12,
              marginTop: 10,
              color: "#aaa",
              textAlign: "center",
            }}
          >
            {"Enter Registered Number\nand Password to login"}Internet-Access-Error
          </Text>
        </View> */}

        

        <View style={{ alignItems: "center",backgroundColor:colors.background,flex:1,justifyContent:"center" }}>
        {/* <Image
        style={{width:"90%"}}
        source={require('../assets/Internet-Access-Error.jpg')}
      /> */}
       <Feather name="wifi-off" size={100} color={"red"} />
          <Text style={{ color:colors.white, fontSize: 20 ,paddingTop:35}}>
            Don't have an Internet?
          </Text>
          {/* <Text
            
            style={{ color: "#F3950D", fontWeight: "bold", fontSize: 24 }}
          >
            Try Again !
          </Text> */}
        </View>
        <View></View>
    </View>
  );
}
