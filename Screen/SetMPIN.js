import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import SmoothPinCodeInput from 'react-native-smooth-pincode-input';
import TextBox from '../Components/textBox';
import {colors, spacing} from '../constants/appStyles';
import {useUserInfo} from '../contexts/userInfo';

import {setWebAccountTransactionPin} from '../Services/RequestService';
import {color} from 'react-native-reanimated';

export default function SetMPIN(props) {
  const {onLogin, fcmToken, user} = useUserInfo();
  const mobile = props.navigation.getParam('mobile');
  const password = props.navigation.getParam('password');
  const [mpin, setMPin] = useState('');
  const [confirm_mpin, setConfirm_mpin] = useState('');
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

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
      setWebAccountTransactionPin(mobile, password, mpin, confirm_mpin)
        .then(data => {
          console.log('setAccounttransctionPin', data);
          if (data.status) {
            onLogin(data.responseData);
            // props.navigation.navigate('Home', {id, token});
            //PersonalDetails  screen lagao
          } else {
            props.navigation.navigate('Login', {});
          }
        })
        .catch(error => {
          //alert
          console.log(error);
        })
        .finally(() => setLoading(false));
    }
  }

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView style={styles.containerAvoidView}>
        <View>
          <TextBox
            style={{fontSize: 28, textAlign: 'center', color: colors.white}}>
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
        </View>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginVertical: spacing(20),
          }}>
          {error && <Text style={{color: colors.white}}>{errorMessage}</Text>}
          <TextBox
            style={{
              margin: 20,
              fontSize: 14,
              color: colors.white,
              extAlign: 'center',
            }}>
            New MPIN
          </TextBox>
          <View style={styles.inputView}>
            <SmoothPinCodeInput
              password
              mask="﹡"
              cellSize={36}
              codeLength={4}
              cellSpacing={15}
              textStyle={{color: colors.background, fontSize: 24}}
              cellStyle={{
                borderWidth: 2,
                borderRadius: 5,
                borderColor: '#cccccc',
                backgroundColor: colors.white,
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

          <TextBox style={{margin: 20, fontSize: 14, textAlign: 'center'}}>
            Confirm MPIN
          </TextBox>
          <View style={styles.inputView}>
            <SmoothPinCodeInput
              password
              mask="﹡"
              cellSize={36}
              codeLength={4}
              cellSpacing={15}
              textStyle={{color: colors.background, fontSize: 24}}
              cellStyle={{
                borderWidth: 2,
                borderRadius: 5,
                borderColor: '#cccccc',
                backgroundColor: colors.white,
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
        </View>
        {/* <View style={{ alignItems: "center" }}>
          <Text style={{ color: "#000" }}>Didn't recieve the code?</Text>
          <Text style={{ color: colors.primary, fontWeight: "bold", fontSize: 16 }}>
            Resend OTP
          </Text>
        </View> */}
        {loading ? (
          <View style={{width: '80%'}}>
            <ActivityIndicator size={'large'}></ActivityIndicator>
          </View>
        ) : (
          <View style={{width: '80%'}}>
            <TouchableOpacity
              style={{
                width: 'auto',
                borderRadius: 5,
                height: 40,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: colors.background3,
                marginVertical: spacing(20),
              }}
              onPress={onConfirm}
              // props.navigation.navigate("PersonalDetails");
            >
              <TextBox
                style={{color: '#fff', fontWeight: 'bold', fontSize: 16}}>
                CONFIRM
              </TextBox>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  containerAvoidView: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
    justifyContent: 'center',
  },
  inputView: {
    flexDirection: 'row',
  },
  textInput: {
    width: 40,
    height: 40,
    textAlign: 'center',
    color: colors.background,
    fontSize: 16,
    marginHorizontal: 10,
    // borderBottomWidth: 3,
    borderRadius: 5,
  },
});
