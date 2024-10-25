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
import {create} from 'react-native-extended-stylesheet';
import TextBox from '../Components/textBox';
import CountDown from 'react-native-countdown-component';

import {createAccount} from '../Services/RequestService';
import SmoothPinCodeInput from 'react-native-smooth-pincode-input';
import {sendMobileOTP} from '../Services/RequestService';
import {colors, spacing} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import {useUserInfo} from '../contexts/userInfo';

export default function Verification(props) {
  const {onLogin, fcmToken, user} = useUserInfo();
  const phone = props.navigation.getParam('phone');
  const token = props.navigation.getParam('otp');
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingResend, setLoadingResend] = useState(false);
  const [timeOut, setTimeOut] = useState(true);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (timeOut === false)
      setTimeout(() => {
        setTimeOut(true);
        setShow(false);
      }, 100);
  }, [timeOut]);

  function onPressResend() {
    setLoadingResend(true);
    sendMobileOTP(phone)
      .then(data => {
        console.log('After Send OTP', data);
        if (data.status) {
          // Proceed with OTP Verification and send the reference_code and phone to the next screen
          console.log('Register response', data);
          // props.navigation.navigate("Verification", {
          //   phone:data.responseData.mobile,
          //   otp:data.responseData.otp,
          // });
          setTimeOut(false);
        } else {
          //Alert the error
          // setMessage(data.message.mobile);
        }
      })
      .catch(err => {
        // setMessage(err.message);
        console.log('RegisterScreen Error', err);
      })
      .finally(() => setLoadingResend(false));
  }

  function onVerify() {
    setError(false);
    setErrorMsg('');
    console.log('Verify Otp start', phone, otp);
    if (otp !== '' && otp.length === 6) {
      setLoading(true);
      createAccount(phone, otp,fcmToken)
        .then(data => {
          if (data.status) {
            console.log('createAccount responce data', data);
            // Move to Set MPIN Screen
            if (data?.responseData?.user_status === 'existed') {
              onLogin(data?.responseData);
            } else {
              props.navigation.navigate('SetPassword', {
                mobile: data.responseData.mobile,
                otp: data.responseData.otp,
              });
            }
          } else {
            // send Error Alert
            setError(true);
            // console.log("1234",data);
            setErrorMsg(data.message);
          }
        })
        .catch(err => {
          //Send Error alert
        })
        .finally(() => setLoading(false));
    } else {
      setError(true);
      setError('otp field is empty !!');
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
      <KeyboardAvoidingView style={styles.containerAvoidView}>
        <View>
          <TextBox
            style={{
              fontSize: 28,
              textAlign: 'center',
              color: colors.white,
              marginTop: spacing(50),
            }}>
            {'Verify OTP'}
          </TextBox>
          <TextBox
            style={{
              fontSize: 12,
              marginTop: 10,
              color: colors.primary,
              textAlign: 'center',
            }}>
            Enter your OTP code here
          </TextBox>
        </View>
        <View>
          {error && (
            <Text style={{color: '#f00', padding: 10}}>{errorMsg}</Text>
          )}
          <View style={styles.inputView}>
            <SmoothPinCodeInput
              password
              mask="﹡"
              cellSize={36}
              codeLength={6}
              cellSpacing={10}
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
              value={otp}
              onTextChange={password => setOtp(password)}
            />
          </View>
        </View>
        <View style={{alignItems: 'center'}}>
          <View style={{height: 40}}>
            {timeOut ? (
              <CountDown
                until={60}
                onFinish={() => setShow(true)}
                // onPress={() => alert('hello')}
                size={15}
                timeToShow={['M', 'S']}
                timeLabels={{m: '', s: ''}}
                showSeparator
                digitStyle={{
                  backgroundColor: '#FFF0',
                  borderWidth: 0,
                  borderColor: '#1CC625',
                }}
                digitTxtStyle={{color: '#1CC625'}}
                // timeLabelStyle={{color: 'black', fontWeight: 'bold'}}
                separatorStyle={{color: '#1CC625', size: 15}}
              />
            ) : null}
          </View>

          {loadingResend ? (
            <View style={{height: 40}}>
              <ActivityIndicator size={'large'} />
            </View>
          ) : (
            <View
              style={{
                height: 40,
                marginTop: spacing(20),
                flexDirection: 'row',
              }}>
              <TextBox style={{color: colors.white, fontSize: 14}}>
                Didn't recieve the code?
              </TextBox>
              <TouchableOpacity disabled={!show} onPress={onPressResend}>
                <TextBox
                  style={{
                    color: show === true ? colors.primary : '#e3ad5f',
                    fontWeight: 'bold',
                    fontSize: 14,
                    marginLeft: spacing(8),
                  }}>
                  Resend OTP
                </TextBox>
              </TouchableOpacity>
            </View>
          )}
        </View>
        <View
          style={{
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: spacing(30),
          }}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={['#96939e', '#2b263e']}
            style={{
              marginTop: 20,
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
                disabled={otp.length !== 6}
                style={{
                  width: 'auto',
                  // borderRadius: 5,
                  // padding: spacing(10),

                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                onPress={onVerify}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  VERIFY
                </TextBox>
              </TouchableOpacity>
            )}
          </LinearGradient>
        </View>
        {/* {loading?(<View style={{ width: "80%" }}><ActivityIndicator size={"large"}></ActivityIndicator></View>):(<View style={{ width: "80%" }}>
          <TouchableOpacity
          disabled={otp.length !== 6}
            style={{
              width: "auto",
              borderRadius: 5,
              height: 40,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: otp.length !== 6 ?"#f2c179":colors.primaryLight,

            }}
            onPress={onVerify}
          >
            <TextBox style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
              VERIFY
            </TextBox>
          </TouchableOpacity>
        </View>)} */}
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  containerAvoidView: {
    // flex: 1,
    alignItems: 'center',
    padding: 10,
    justifyContent: 'space-around',
  },
  inputView: {
    flexDirection: 'row',
    marginTop: spacing(30),
  },
  textInput: {
    width: 40,
    height: 40,
    textAlign: 'center',
    color: '#fff',
    fontSize: 16,
    marginHorizontal: 10,
    // borderBottomWidth: 3,
    borderRadius: 5,
  },
});
