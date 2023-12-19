import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import SmoothPinCodeInput from 'react-native-smooth-pincode-input';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';

import {forgetSetMPIN} from '../../api/auth';
import { NavigationActions, StackActions } from 'react-navigation';
import Toast from 'react-native-toast-message';
import { colors } from '../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';

export default function SetForgetMpin(props) {
  const {onLogin, fcmToken,user} = useUserInfo();
  const mobile = props.navigation.getParam('mobile');
  const password = props.navigation.getParam('password');
  const [mpin, setMPin] = useState('');
  const [confirm_mpin, setConfirm_mpin] = useState('');
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading,setLoading]=useState(false);

  function onConfirm() {
    setErrorMessage('');
    setError(false);

    if (mpin === '' || confirm_mpin === '') {
      setErrorMessage('Fields empty! Please enter MPIN');
      setError(true);
      return;
    }
    if (mpin !== confirm_mpin) {
      setErrorMessage("MPIN don't match!");
      setError(true);
      return;
    }
    if (mpin.length < 4 || confirm_mpin.length < 4) {
      setErrorMessage('MPIN sould have 4 digit!');
      setError(true);
      return;
    }
    if (mpin === confirm_mpin) {
      console.log(
        'setMpin to setAccounttransferpin',
        mobile,
        password,
        mpin,
        confirm_mpin,
      );
      setLoading(true);
      forgetSetMPIN(mobile,password,mpin,confirm_mpin)
        .then(data => {
          console.log('setAccounttransctionPin', data);
          if (data.status) {
            Toast.show({
              type: 'success',
              text1: 'm-PIN Changed Successfully .',
            });
            onLogin(data.responseData);
            // props.navigation.navigate('Home', {mobile});

            props.navigation.dispatch(
              StackActions.reset({
                index: 0,
                actions: [NavigationActions.navigate({ routeName: "Home",params:{} })],
              })
            );
            //PersonalDetails  screen lagao
          } else {
            props.navigation.navigate('Login',{});
          }
        })
        .catch(error => {
          //alert
          console.log(error);
        }).finally(()=>setLoading(false));
    }
  }

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView style={styles.containerAvoidView}>
        {/* <View>
          <TextBox style={{fontSize: 28, textAlign: 'center', color: '#000'}}>
            {'Set MPIN'}
          </TextBox>
          <TextBox
            style={{
              fontSize: 12,
              marginTop: 10,
              color: '#aaa',
              textAlign: 'center',
            }}>
            {
              'Remember this MPIN for future login\nand transaction authentications'
            }
          </TextBox>
        </View> */}
        <View>
          {error && <Text style={{color:colors.red}}>{errorMessage}</Text>}
          <TextBox style={{margin: 20, fontSize: 14,color:colors.primary}}>New MPIN</TextBox>
          <View style={styles.inputView}>
            <SmoothPinCodeInput
              password
              mask="﹡"
              cellSize={36}
              codeLength={4}
              cellSpacing={15}
              textStyle={{color:colors.white, fontSize: 24}}
              cellStyle={{
                borderWidth: 2,
                borderRadius: 5,
                borderColor:colors.primary,
                backgroundColor:colors.background2,
                width: 40,
                height: 40,
              }}
              cellStyleFocused={{
                borderColor: colors.primary,
                backgroundColor:colors.white,
              }}
              value={mpin}
              onTextChange={password => setMPin(password)}
            />
          </View>

          <TextBox style={{margin: 20, fontSize: 14,color:colors.primary}}>Confirm MPIN</TextBox>
          <View style={styles.inputView}>
            <SmoothPinCodeInput
              password
              mask="﹡"
              cellSize={36}
              codeLength={4}
              cellSpacing={15}
              textStyle={{color:colors.white, fontSize: 24}}
              cellStyle={{
                borderWidth: 2,
                borderRadius: 5,
                borderColor:colors.primary,
                backgroundColor:colors.background2,
                width: 40,
                height: 40,
              }}
              cellStyleFocused={{
                borderColor: colors.primary,
                backgroundColor:colors.white,
              }}
              value={confirm_mpin}
              onTextChange={password => setConfirm_mpin(password)}
            />
          </View>
        </View>
        {/* <View style={{ alignItems: "center" }}>
          <Text style={{ color: "#000" }}>Didn't recieve the code?</Text>
          <Text style={{ color: colors.primary, fontWeight: "bold", fontSize: 16 }}>
            Resend OTP
          </Text>
        </View> */}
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
                onPress={onConfirm}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  CONFIRM
                </TextBox>
              </TouchableOpacity>)}
              </LinearGradient>
          </View>
        {/* {loading?(<View style={{width: '80%'}}><ActivityIndicator size={"large"}></ActivityIndicator></View>):(<View style={{width: '80%'}}>
          <TouchableOpacity
            style={{
              width: 'auto',
              borderRadius: 5,
              height: 40,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.primary,
            }}
            onPress={onConfirm}
            // props.navigation.navigate("PersonalDetails");
          >
            <TextBox style={{color:colors.white, fontWeight: 'bold', fontSize: 16}}>
              CONFIRM
            </TextBox>
          </TouchableOpacity>
        </View>)} */}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:colors.background,
  },
  containerAvoidView: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
    justifyContent: 'space-around',
  },
  inputView: {
    flexDirection: 'row',
  },
  textInput: {
    width: 40,
    height: 40,
    textAlign: 'center',
    color:colors.white,
    fontSize: 16,
    marginHorizontal: 10,
    // borderBottomWidth: 3,
    borderRadius: 5,
  },
});
