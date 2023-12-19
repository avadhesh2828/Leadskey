import React, { useState, useEffect } from "react";
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { NavigationActions, StackActions } from "react-navigation";
import {forgetPassword} from "../../api/auth";
import TextBox from "../../Components/textBox";
import { colors } from "../../constants/appStyles";


export default function ForgetPassword(props) {
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState(false);
  const [loading,setLoading]=useState(false);

  function onForget() {
    if (phone.length !== 10) {
      setError(true);
    } else {
      setLoading(true);
      forgetPassword(phone)
        .then((data) => {
          console.log("After Send OTP",data);
          if (data.status) {
            // Proceed with OTP Verification and send the reference_code and phone to the next screen
            console.log("Register response",data);
            props.navigation.navigate("VerifyPasswordOtp", {
              phone:data.responseData.mobile,
              otp:data.responseData.otp,
              // reference_code: data.responseData.mobile,
            });
            // props.navigation.dispatch(
            //   StackActions.reset({
            //     index: 0,
            //     actions: [NavigationActions.navigate({ routeName: "VerifyPasswordOtp" ,params:{
            //       phone:data.responseData.mobile,
            //       otp:data.responseData.otp,
            //        }})],
            //   })
            // );
          } else {
            //Alert the error
            setError(true);
            setMessage(data.message);
            console.log("ASDDDD",data);
          }
        })
        .catch((err) => {
          setMessage(err.message);
          console.log("RegisterScreen Error",err);
        }).finally(()=>setLoading(false));
    }
  }

  useEffect(() => {
    if (phone === "" && error) {
      setError(false);
    }
  }, [phone]);
  return (
    <View style={{ flex: 1, width: "100%" ,backgroundColor:colors.background,}}>
      <KeyboardAvoidingView
        style={{
          alignItems: "center",
          flex: 1,
          padding: 10,
          justifyContent: "space-around",
        }}
      >
        <View>
          {/* <Text style={{ fontSize: 28, textAlign: "center",color:"#000" }}>
            {"Forget Password\n"}
          </Text> */}
          <Text style={{ fontSize: 13, marginTop: 10, color:colors.primary}}>
            Enter regd. phone number here
          </Text>
        </View>
        <View style={{ width: "80%", marginHorizontal: 20 }}>
          {error && (
            <Text style={{ color: "#f00", padding: 5 }}>
              {message}
            </Text>
          )}
          <TextInput
            autoFocus={true}
            maxLength={10}
            keyboardType="phone-pad"
            selectionColor={colors.primary}
            style={{
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              textAlign: "center",
              borderColor: colors.primary,
              color:colors.white,
              backgroundColor:colors.background2,
            }}
            onChangeText={(text) => {
              setPhone(text);
            }}
            value={phone}
          />
          <View
            style={{
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{marginTop: 30, borderRadius: 20,width:'50%',height: 40,alignContent:'center',justifyContent:'center'}}>
              {loading?(<ActivityIndicator size={'large'} color={colors.primary}></ActivityIndicator>):(  
              <TouchableOpacity
                style={{
                  width: 'auto',
                  // borderRadius: 5,
                  
                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                onPress={onForget}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  Request OTP
                </TextBox>
              </TouchableOpacity>)}
              </LinearGradient>
          </View>
          
        </View>

        <View style={{ alignItems: "center" }}>
          <Text style={{color:'red'}}>{message}</Text>
          <Text style={{ color:colors.white, fontSize: 12 }}>
            Login using other account details ?
          </Text>
          <Text
            onPress={() => {
              props.navigation.navigate("Login");
            }}
            style={{ color: colors.primary, fontWeight: "bold", fontSize: 14 }}
          >
            Login here
          </Text>
        </View>
        <View></View>
      </KeyboardAvoidingView>
    </View>
  );
}
