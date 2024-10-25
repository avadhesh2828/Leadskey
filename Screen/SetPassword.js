import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import TextBox from '../Components/textBox';
import SmoothPinCodeInput from 'react-native-smooth-pincode-input';

import {setAccountTransactionPin} from '../Services/RequestService';
import {useUserInfo} from '../contexts/userInfo';
import {colors} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import {registerAccount} from '../api/auth';

export default function SetPassword(props) {
  const {onLogin, fcmToken, user} = useUserInfo();
  const mobile = props.navigation.getParam('mobile');
  const otp = props.navigation.getParam('otp');
  console.log('SetPassword props', mobile, otp);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mpin, setMPin] = useState('');
  const [confirm_mpin, setConfirm_mpin] = useState('');
  const [loading, setLoading] = useState(false);
  function onConfirm() {
    setError(false);
    setErrorMsg(false);
    if (name === '') {
      setError(true);
      setErrorMsg('Please Enter Your Name !');
    }
    // else if (password !== confirmPassword) {
    //   setError(true);
    //   setErrorMsg('Password and Confirm Password are not match!');
    // }
    else if (mpin === '') {
      setError(true);
      setErrorMsg('Enter m-PIN is empty');
    } else if (mpin !== confirm_mpin) {
      setError(true);
      setErrorMsg('m-PIN and Confirm m-PIN are not match !');
    }
    // else if (password === '') {
    //   setError(true);
    //   setErrorMsg('Enter password is empty');
    // }
    else {
      setLoading(true);
      registerAccount(mobile, name, mpin, fcmToken)
        .then(data => {
          console.log('setAccounttransctionPin', data);
          onLogin(data.responseData);
          // if (data.status) {
          //   props.navigation.navigate('Home', {mobile,otp});
          //   //PersonalDetails  screen lagao
          // } else {
          //   props.navigation.navigate('Login', {mobile, token});
          // }
        })
        .catch(error => {
          //alert
          console.log(error);
        })
        .finally(() => setLoading(false));
    }
  }
  return (
    <LinearGradient
      start={{x: 0, y: 0}}
      end={{x: 0, y: 1}}
      colors={['#374158', '#272339', '#374158']}
      style={{
        flex: 5,
        width: '100%',
        height: '100%',
        // justifyContent: 'center',
        // alignItems: 'center',
      }}>
      <KeyboardAvoidingView
        style={{
          alignItems: 'center',
          flex: 1,
          padding: 10,
          // justifyContent: 'space-around',
        }}>
        {/* <View>
          <TextBox style={{ fontSize: 32, textAlign: "center" }}>
            {"Set Password"}
          </TextBox>
          <TextBox style={{ fontSize: 16, marginTop: 10, color: "#aaa" }}>
            Set a strong password for your account
          </TextBox>
        </View> */}

        <View style={{width: '80%', marginHorizontal: 20}}>
          {/* {errorPass && (
            <TextBox style={{color: '#f00'}}>Password don't match!</TextBox>
          )} */}
          {/* <Text style={{ marginVertical: 20, fontSize: 16 }}>
            New Login Password
          </Text> */}
          <TextInput
            placeholder="Name"
            placeholderTextColor={colors.white}
            autoFocus={true}
            selectionColor={colors.primary}
            onChangeText={text => {
              setName(text);
            }}
            value={name}
            style={{
              marginTop: 20,
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.primary,
              color: colors.white,
              backgroundColor: colors.background2,
            }}
          />

          {/* <TextInput
            placeholder="New Login Password"
            placeholderTextColor={colors.white}
            // autoFocus={true}
            selectionColor={colors.primary}
            secureTextEntry={true}
            onChangeText={text => {
              setPassword(text);
            }}
            value={password}
            style={{
              marginTop: 20,
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.primary,
              color: colors.white,
              backgroundColor: colors.background,
            }}
          /> */}
          {/* <Text style={{ marginVertical: 20, fontSize: 16 }}>
            Confirm Login Password
          </Text> */}
          {/* <TextInput
            placeholder="Confirm Login Password"
            placeholderTextColor={colors.white}
            selectionColor={colors.primary}
            secureTextEntry={true}
            onChangeText={text => {
              setConfirmPassword(text);
            }}
            value={confirmPassword}
            style={{
              marginTop: 20,
              paddingVertical: 5,
              paddingHorizontal: 20,
              borderRadius: 5,
              fontSize: 16,
              borderWidth: 1,
              borderColor: colors.primary,
              color: colors.white,
              backgroundColor: colors.background2,
            }}
          /> */}
        </View>
        <View
          style={{
            width: '80%',
            marginHorizontal: 20,
            flex: 1,
            alignSelf: 'center',
            alignContent: 'center',
          }}>
          <TextBox
            style={{
              paddingTop: 25,
              paddingBottom: 10,
              alignSelf: 'center',
              fontSize: 14,
              color: colors.primary,
            }}>
            New MPIN
          </TextBox>
          <View style={styles.inputView}>
            <SmoothPinCodeInput
              password
              mask="﹡"
              cellSize={36}
              codeLength={4}
              cellSpacing={25}
              textStyle={{color: colors.white, fontSize: 24}}
              cellStyle={{
                borderWidth: 2,
                borderRadius: 5,
                borderColor: colors.primary,
                backgroundColor: colors.background2,
                width: 40,
                height: 40,
              }}
              cellStyleFocused={{
                borderColor: colors.primary,
                backgroundColor: colors.white,
              }}
              value={mpin}
              onTextChange={password => setMPin(password)}
            />
          </View>

          <TextBox
            style={{
              paddingTop: 25,
              paddingBottom: 10,
              alignSelf: 'center',
              fontSize: 14,
              color: colors.primary,
            }}>
            Confirm MPIN
          </TextBox>
          <View style={styles.inputView}>
            <SmoothPinCodeInput
              password
              mask="﹡"
              cellSize={36}
              codeLength={4}
              cellSpacing={25}
              textStyle={{color: colors.white, fontSize: 24}}
              cellStyle={{
                borderWidth: 2,
                borderRadius: 5,
                borderColor: colors.primary,
                backgroundColor: colors.background2,
                width: 40,
                height: 40,
              }}
              cellStyleFocused={{
                borderColor: colors.primary,
                backgroundColor: colors.white,
              }}
              value={confirm_mpin}
              onTextChange={password => setConfirm_mpin(password)}
            />
          </View>
          <View
            style={{
              width: '80%',
              marginHorizontal: 20,
              flex: 1,
              alignSelf: 'center',
              alignContent: 'center',
            }}>
            {error && (
              <Text style={{color: '#f00', paddingTop: 20}}>
                <TextBox style={{color: '#f00', paddingHorizontal: 100}}>
                  {errorMsg}
                </TextBox>
              </Text>
            )}
          </View>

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
              style={{
                marginTop: 30,
                borderRadius: 20,
                width: '50%',
                height: 40,
                alignContent: 'center',
                justifyContent: 'center',
              }}>
              {loading ? (
                <ActivityIndicator
                  size={'large'}
                  color={colors.primary}></ActivityIndicator>
              ) : (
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
                </TouchableOpacity>
              )}
            </LinearGradient>
          </View>

          {/* {loading?(<View style={{marginTop: 100}}><ActivityIndicator size={"large"}></ActivityIndicator></View>):(<View style={{marginTop: 100}}>
            <TouchableOpacity
              style={{
                width: 'auto',
                borderRadius: 5,
                height: 40,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: colors.primary,
              }}
              onPress={onConfirm}>
              <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                CONFIRM
              </Text>
            </TouchableOpacity>
          </View>)} */}
        </View>

        <View></View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerAvoidView: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
    justifyContent: 'space-around',
  },
  inputView: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  textInput: {
    backgroundColor: colors.red,
    // width: 40,
    // height: 40,
    textAlign: 'center',
    color: colors.white,
    fontSize: 16,
    // marginHorizontal: 20,
    // paddingStart:20,
    // borderBottomWidth: 3,
    justifyContent: 'center',
    borderRadius: 5,
    // width:"80%",
    alignSelf: 'center',
  },
});
