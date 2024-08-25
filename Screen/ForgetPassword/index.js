import React, {useState, useEffect} from 'react';
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {NavigationActions, StackActions} from 'react-navigation';
import {forgetPassword} from '../../api/auth';
import TextBox from '../../Components/textBox';
import {colors, spacing} from '../../constants/appStyles';

export default function ForgetPassword(props) {
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  function onForget() {
    if (phone.length !== 10) {
      setError(true);
    } else {
      setLoading(true);
      forgetPassword(phone)
        .then(data => {
          console.log('After Send OTP', data);
          if (data.status) {
            // Proceed with OTP Verification and send the reference_code and phone to the next screen
            console.log('Register response', data);
            props.navigation.navigate('VerifyPasswordOtp', {
              phone: data.responseData.mobile,
              otp: data.responseData.otp,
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
            console.log('ASDDDD', data);
          }
        })
        .catch(err => {
          setMessage(err.message);
          console.log('RegisterScreen Error', err);
        })
        .finally(() => setLoading(false));
    }
  }

  useEffect(() => {
    if (phone === '' && error) {
      setError(false);
    }
  }, [phone]);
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
      <View style={{flex: 1, width: '100%'}}>
        <View
          style={{
            alignItems: 'center',
            flex: 1,
            padding: 10,
            justifyContent: 'space-around',
          }}>
          {/* <Text style={{ fontSize: 28, textAlign: "center",color:"#000" }}>
            {"Forget Password\n"}
          </Text> */}
          <View
            style={{
              width: '20%',
              justifyContent: 'center',
              alignItems: 'center',
              paddingTop: spacing(30),
              margin: 5,
              flex: 0.5,
            }}>
            <Image
              style={{width: 75, height: 75}}
              resizeMode="center"
              source={require('../../assets/logo.png')}
            />
          </View>
          <View
            style={{
              width: '90%',
              marginHorizontal: 20,
              marginTop: 10,
              flex: 1,
              borderColor: colors.background,
              borderWidth: 1,
              shadowColor: colors.black,
              shadowOffset: {width: 4, height: 4},
              elevation: 15,
              // shadowOpacity: 0.8,
              shadowRadius: 3,
              backgroundColor: colors.background2,
              paddingHorizontal: spacing(20),
              borderRadius: 10,
              paddingVertical: spacing(30),
            }}>
            <Text
              style={{
                fontSize: 24,
                textAlign: 'center',
                color: colors.skyblue,
              }}>
              Forget Password
            </Text>

            <TextInput
              autoFocus={true}
              maxLength={10}
              keyboardType="phone-pad"
              selectionColor={colors.primary}
              style={{
                paddingVertical: 5,
                paddingHorizontal: 20,
                borderRadius: 10,
                fontSize: 16,
                borderWidth: 1,
                textAlign: 'center',
                borderColor: colors.primary,
                color: colors.white,
                backgroundColor: colors.background2,
                marginVertical: spacing(20),
              }}
              onChangeText={text => {
                setPhone(text);
              }}
              value={phone}
            />
            {error && <Text style={{color: 'red', padding: 5}}>{message}</Text>}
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
                    onPress={onForget}>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      Request OTP
                    </TextBox>
                  </TouchableOpacity>
                )}
              </LinearGradient>
            </View>
          </View>

          <View
            style={{
              alignItems: 'center',
              flexDirection: 'row',
              marginTop: spacing(30),
            }}>
            <Text style={{color: colors.white, fontSize: 12}}>
              Login using other account details ?
            </Text>
            <Text
              onPress={() => {
                props.navigation.navigate('Login');
              }}
              style={{
                color: colors.primary,
                fontWeight: 'bold',
                fontSize: 14,
                marginLeft: 5,
              }}>
              LOGIN
            </Text>
          </View>
          <View style={{flex: 2}}></View>
        </View>
      </View>
    </LinearGradient>
  );
}
