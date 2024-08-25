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
import TextBox from '../../Components/textBox';
import CountDown from 'react-native-countdown-component';

import SmoothPinCodeInput from 'react-native-smooth-pincode-input';
import {forgetMPIN, forgetVerifyMPIN} from '../../api/auth';
import {NavigationActions, StackActions} from 'react-navigation';
import {colors, spacing} from '../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';

export default function VerifyMPINOtp(props) {
  const phone = props.navigation.getParam('phone');
  // const token = props.navigation.getParam("otp");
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
    setError(false);
    forgetMPIN(phone)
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
          setError(true);
          if (typeof data.message === 'string') setErrorMsg(data.message);
          else setErrorMsg('Invalid Mobile !');
        }
      })
      .catch(err => {
        setError(true);
        if (typeof err.message === 'string') setErrorMsg(err.message);
        else setErrorMsg('Error !!!');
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
      forgetVerifyMPIN(phone, otp)
        .then(data => {
          if (data.status) {
            console.log('createAccount responce data', data);
            // Move to Set MPIN Screen
            props.navigation.navigate('SetForgetMpin', {
              mobile: data.responseData.mobile,
              otp: data.responseData.otp,
            });
            // props.navigation.dispatch(
            //   StackActions.reset({
            //     index: 0,
            //     actions: [NavigationActions.navigate({ routeName: "SetForgetMpin",params:{mobile: data.responseData.mobile,
            //       otp:data.responseData.otp,} })],
            //   })
            // );
          } else {
            // send Error Alert
            setError(true);
            // console.log("1234",data);
            setError(true);
            if (typeof data.message === 'string') setErrorMsg(data.message);
            else setErrorMsg('Invalid otp !');
          }
        })
        .catch(err => {
          setError(true);
          if (typeof err.message === 'string') setErrorMsg(err.message);
          else setErrorMsg('Error !!!');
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
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <View style={styles.containerAvoidView}>
        <View>
          <TextBox
            style={{fontSize: 28, textAlign: 'center', color: colors.white}}>
            {'Verify your\nPhone number'}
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
            <Text style={{color: colors.red, padding: 10}}>{errorMsg}</Text>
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
                color: colors.white,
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
          <TextBox style={{color: colors.white, fontSize: 12}}>
            Didn't recieve the code?
          </TextBox>
          {loadingResend ? (
            <View style={{height: 40}}>
              <ActivityIndicator size={'large'} color={colors.primary} />
            </View>
          ) : (
            <View style={{height: 40}}>
              <TouchableOpacity disabled={!show} onPress={onPressResend}>
                <TextBox
                  style={{
                    color: show === true ? colors.primary : '#e3ad5f',
                    fontWeight: 'bold',
                    fontSize: 14,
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
            marginVertical: spacing(10),
          }}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={['#96939e', '#2b263e']}
            style={{
              marginTop: 10,
              borderRadius: 10,
              width: '100%',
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
                onPress={onVerify}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  VERIFY
                </TextBox>
              </TouchableOpacity>
            )}
          </LinearGradient>
        </View>
        {/* {loading ? (
          <View style={{width: '80%'}}>
            <ActivityIndicator size={'large'}></ActivityIndicator>
          </View>
        ) : (
          <View style={{width: '80%'}}>
            <TouchableOpacity
              disabled={otp.length !== 6}
              style={{
                width: 'auto',
                borderRadius: 5,
                height: 40,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor:
                  otp.length !== 6 ? '#f2c179' : colors.primaryLight,
              }}
              onPress={onVerify}>
              <TextBox
                style={{color: colors.white, fontWeight: 'bold', fontSize: 16}}>
                VERIFY
              </TextBox>
            </TouchableOpacity>
          </View>
        )} */}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  containerAvoidView: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 10,
    justifyContent: 'space-around',
  },
  inputView: {
    flexDirection: 'row',
  },
  textInput: {
    width: 40,
    height: 40,
    textAlign: 'center',
    color: colors.white,
    fontSize: 16,
    marginHorizontal: 10,
    // borderBottomWidth: 3,
    borderRadius: 5,
  },
});
