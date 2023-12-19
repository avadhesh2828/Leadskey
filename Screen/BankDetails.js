import React, { useState,useEffect } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { NavigationActions, StackActions } from "react-navigation";
import {getBankDetails,updateBankDetails} from "../api/auth";
import Loader from "../Components/loader";
import {useUserInfo} from "../contexts/userInfo";
import Toast from 'react-native-toast-message';
import TextBox from "../Components/textBox";
import { colors } from "../constants/appStyles";
import LinearGradient from "react-native-linear-gradient";

export default function BankDetails(props) {
  const {logout,user} = useUserInfo();
  
  const phone =user?.mobile;
  const mpin = user?.mpin;
  const [loading,setLoading]=useState(false);
  const [updating,setUpdating]=useState(false);
  const [bank_ac_no,setBank_ac_no]=useState("");
  const [ifsc,setIfsc]=useState("");
  const [bank_name,setBank_name]=useState("");
  const [branch_name,setBranch_name]=useState("");
  const [bank_city,setBank_city]=useState("");
  const [bank_state,setBank_state]=useState("");
  const [error,setError]=useState(false);
  const [errorMessage,setErrorMessage]=useState("");

  useEffect(()=>{
    getBankData();
  },[]);

  const getBankData =()=>{
   setLoading(true);
   getBankDetails(phone,mpin)
   .then((data) => {
    
     if (data.status) {
      setBank_ac_no(data.responseData.bank_ac_no);
      setIfsc(data.responseData.ifsc);
      setBank_name(data.responseData.bank_name);
      setBranch_name(data.responseData.branch_name);
      setBank_city(data.responseData.bank_city);
      setBank_state(data.responseData.bank_state);
      console.log("Bank Details of user ",data);
     }
   })
   .catch((er) => {
     console.log(er);
   }).finally(()=>{console.log("Bank Details finally bllock");
 setLoading(false);}) 
  }
  

  function onSubmit() {
    setErrorMessage("");
    setError(false);
    setUpdating(true);

    if (
      bank_ac_no === "" ||
      ifsc === "" ||
      bank_ac_no === "null" ||
      ifsc === "null" ||
      bank_ac_no === "NULL" ||
      ifsc === "NULL" ||
      bank_name === "" ||
      branch_name === ""
    ) {
      setErrorMessage("Fill all fields!");
      setError(true);
      setUpdating(false);
      return;
    }
    updateBankDetails(phone,mpin,bank_ac_no,ifsc,bank_name,branch_name,bank_city,bank_state)
      .then((data) => {
        console.log("Bank Details of user ",phone,mpin,bank_ac_no,ifsc,bank_name,branch_name,bank_city,bank_state);
        if (data.status) {
          Toast.show({
            type: 'success',
            text1:"Bank Details Updated successfully",
          });
          console.log("Bank update successfully ",phone,mpin,bank_ac_no,ifsc,bank_name,branch_name,bank_city,bank_state);
          // props.navigation.dispatch(
          //   StackActions.reset({
          //     index: 0,
          //     actions: [NavigationActions.navigate({ routeName: "Profile",params:{} })],
          //   })
          // );
          props.navigation.goBack();
        }
      })
      .catch((er) => {
        console.log(er);
      }).finally(()=>{setUpdating(false)});
  }






  return (
    <>
    {loading?(<View style={{ flex: 1, width: "100%",justifyContent:"center",backgroundColor: colors.background, }}><Loader large/></View>):(<View style={{ flex: 1, width: "100%" ,backgroundColor:colors.background,}}>
      <KeyboardAvoidingView
        style={{
          alignItems: "center",
          flex: 1,
          padding: 10,
          justifyContent: "space-around",
        }}
      >
        {/* <View>
          <Text style={{ fontSize: 28, textAlign: "center" }}>
            {"Bank Details"}
          </Text>
          <Text
            style={{
              fontSize: 12,
              marginTop: 10,
              color: "#aaa",
              textAlign: "center",
            }}
          >
            {"Enter your Bank Details"}
          </Text>
        </View> */}

        <View style={{ width: "80%", marginHorizontal: 20 }}>
          {/* <Text style={{ margin: 20, fontSize: 16 }}>Phone Number</Text> */}
          <TextInput
            autoFocus={true}
            selectionColor={colors.primary}
            placeholder="Account Number"
            placeholderTextColor={colors.white}
            keyboardType="number-pad"
            style={{
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.primary,
              color:colors.white,
              backgroundColor:colors.background2
            }}
            value={bank_ac_no}
            onChangeText={(text)=>{setBank_ac_no(text)}}
          />
          {/* <Text style={{ margin: 20, fontSize: 16 }}>Password</Text> */}
          {/* <TextInput
            selectionColor={colors.primary}
            placeholder="Confirm Account Number"
            placeholderTextColor={'#666'}
            keyboardType="number-pad"
            style={{
              marginTop: 10,
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.primary,
              color:"#000",
            }}
          /> */}

          <TextInput
            selectionColor={colors.primary}
            placeholder="IFSC"
            placeholderTextColor={colors.white}
            style={{
              marginTop: 10,
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.primary,
              color:colors.white,
              backgroundColor:colors.background2,
            }}
            value={ifsc}
            onChangeText={(text)=>{setIfsc(text)}}
          />
          <TextInput
            selectionColor={colors.primary}
            placeholder="Bank Name"
            placeholderTextColor={colors.white}
            // keyboardType="number-pad"
            style={{
              marginTop: 10,
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.primary,
              color:colors.white,
              backgroundColor:colors.background2
            }}
            value={bank_name}
            onChangeText={(text)=>{setBank_name(text)}}
          />
          <TextInput
            selectionColor={colors.primary}
            placeholder="Branch Name"
            placeholderTextColor={colors.white}
            // keyboardType="number-pad"
            style={{
              marginTop: 10,
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.primary,
              color:colors.white,
              backgroundColor:colors.background2,
            }}
            value={branch_name}
            onChangeText={(text)=>{setBranch_name(text)}}
          />
          <TextInput
            selectionColor={colors.primary}
            placeholder="Bank City"
            placeholderTextColor={colors.white}
            // keyboardType="number-pad"
            style={{
              marginTop: 10,
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor:colors.primary,
              color:colors.white,
              backgroundColor:colors.background2,
            }}
            value={bank_city}
            onChangeText={(text)=>{setBank_city(text)}}
          />
          <TextInput
            selectionColor={colors.primary}
            placeholder="Bank State"
            placeholderTextColor={colors.white}
            // keyboardType="number-pad"
            style={{
              marginTop: 10,
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.primary,
              color:colors.white,
              backgroundColor:colors.background2,
            }}
            value={bank_state}
            onChangeText={(text)=>{setBank_state(text)}}
          />
          {error && <TextBox style={{color:"red",marginTop:10,fontSize:16}}>{errorMessage}</TextBox>}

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
              {updating?(<ActivityIndicator size={'large'} color={colors.primary}></ActivityIndicator>):(  
              <TouchableOpacity
                style={{
                  width: 'auto',
                  // borderRadius: 5,
                  
                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                onPress={onSubmit}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  SUBMIT
                </TextBox>
              </TouchableOpacity>)}
              </LinearGradient>
          </View>


          {/* {updating?(<View style={{ marginTop: 20 }}><Loader large /></View>):(<View style={{ marginTop: 20 }}>
            <TouchableOpacity
              style={{
                width: "auto",
                borderRadius: 5,
                height: 40,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.primary,
              }}
              onPress={onSubmit}
            >
              <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 14 }}>
                SUBMIT
              </Text>
            </TouchableOpacity>
          </View>)} */}
        </View>

        {/* <View style={{ alignItems: "center" }}>
          <Text style={{ color: "#000" }}>Already have an account?</Text>
          <Text style={{ color:colors.primary, fontWeight: "bold", fontSize: 16 }}>
            Login here
          </Text>
        </View> */}
        <View></View>
      </KeyboardAvoidingView>
    </View>)}
    </>
  );
}
