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
import {forgetMPIN} from "../../api/auth";
import AxiosService from "../../api/AxiosService";
import TextBox from "../../Components/textBox";
import { colors } from "../../constants/appStyles";
import { useUserInfo } from "../../contexts/userInfo";
// import { sendMobileOTP } from "../Services/RequestService";


export default function ForgetMpin(props) {
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState(false);
  const [loading,setLoading]=useState(false);

  const token = AxiosService.getAuthorizationToken();
  const {user} = useUserInfo();

  function onForget() {
    setError(false);
    setMessage("");
    if (phone.length !== 10) {
      setError(true);
    }
    else if(phone !==user.mobile){
setError(true);
setMessage("Please Enter login mobile Number !");
    } else {
      console.log("Forget m-PIN send otp top",{user, token});
      setLoading(true);
      forgetMPIN(phone)
        .then((data) => {
          console.log("Forget m-PIN send otp",data);
          if (data.status) {
            // onLogin(data.responseData);
            props.navigation.navigate("VerifyMPINOtp", { phone });
            // props.navigation.dispatch(
            //   StackActions.reset({
            //     index: 0,
            //     actions: [NavigationActions.navigate({ routeName: "VerifyMPINOtp",params:{phone} })],
            //   })
            // );
            console.log("Status is true",data.responseData);
          }
          else
          {
            // props.navigation.navigate("Login", { phone });
          }
        })
        .catch((error) => {
          //alert
          setError(true);
          if(typeof error.message === "string")
          setMessage(error?.message);
          else
          setMessage("Error in network !");
          // setMessage(error.message);
          console.log("Error in request otp ",error);
        }).finally(()=>setLoading(false))
    }
  }

  useEffect(() => {
    if (phone === "" && error) {
      setError(false);
    }
  }, [phone]);
  return (
    <View style={{ flex: 1, width: "100%",backgroundColor:colors.background }}>
      <KeyboardAvoidingView
        style={{
          alignItems: "center",
          flex: 1,
          padding: 10,
          justifyContent: "space-around",
        }}
      >
        <View>
          {/* <Text style={{ fontSize: 28, textAlign: "center",color:colors.black }}>
            {"Forget Password\n"}
          </Text> */}
          <Text style={{ fontSize: 12, marginTop: 10, color:colors.primary}}>
            Enter regd. phone number here
          </Text>
        </View>
        <View style={{ width: "80%", marginHorizontal: 20 }}>
          {/* {error && (
            <Text style={{ color: "#f00", padding: 5 }}>
              Phone number not valid!
            </Text>
          )} */}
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
              borderColor:colors.primary,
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
          <Text style={{color:colors.red}}>{message}</Text>
          {/* <Text style={{ color: "#000", fontSize: 12 }}>
            Login using other account details ?
          </Text>
          <Text
            onPress={() => {
              props.navigation.navigate("Login");
            }}
            style={{ color: colors.primary, fontWeight: "bold", fontSize: 14 }}
          >
            Login here
          </Text> */}
        </View>
        <View></View>
      </KeyboardAvoidingView>
    </View>
  );
}
