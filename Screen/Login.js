import React, {useEffect, useState} from 'react';
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import {processLogin} from '../Services/RequestService';
import {useUserInfo} from '../contexts/userInfo';
// import { ActivityIndicator } from "react-native-paper";
import TextBox from '../Components/textBox';
import {colors, spacing} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import MyCarouselImage from '../Components/ParallaxImageSlider/imageSlider';
import {getAdvertisementByPage} from '../api/auth';

export default function Login(props) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const {onLogin, fcmToken, user} = useUserInfo();
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [adsList, setAdsList] = useState([]);

  useEffect(() => {
    setLoading(true);
    getAdvertisementByPage({
      page_id: 2,
    })
      .then(data => {
        if (data?.status) {
          setAdsList(data?.responseData);
          // setFatherName(data.responseData.father_name);
          // setEmail(data.responseData.email);
          // setAddress(data.responseData.address);
          console.log('Youtube Video of user ', data);
        }
      })
      .catch(er => {
        console.log('Error', er);
      })
      .finally(() => {
        console.log('Youtube Video finally bllock');
        setLoading(false);
      });
  }, []);

  function onPressLogin() {
    setError(false);
    setErrorMsg('');

    setLoading(true);

    console.log('setMpin to setAccounttransferpin', mobile, password);
    processLogin(mobile, password, fcmToken)
      .then(data => {
        console.log('processLogin', data);
        if (data.status) {
          if (data.responseData.mpin && data.responseData.mpin !== 'NULL') {
            onLogin(data.responseData);
          } else {
            props.navigation.navigate('SetMPIN', {mobile, password});
          }
          console.log('login to setMPIN ');
        } else {
          setError(true);
          if (typeof data.message === 'string') setErrorMsg(data?.message);
          else setErrorMsg('Invalid Login details!');
        }
      })
      .catch(error => {
        //alert
        setError(true);
        setErrorMsg('error in catch:');
        console.log('login Api', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }
  {
    console.log('Login+++++++++++++');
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
      <ScrollView style={{width: '100%'}}>
        <KeyboardAvoidingView
          style={{
            alignItems: 'center',
            flex: 1,
            padding: 10,
            justifyContent: 'space-around',
          }}>
          <View
            style={{
              width: '20%',
              justifyContent: 'center',
              alignItems: 'center',
              paddingTop: spacing(30),
              margin: 5,
            }}>
            <Image
              style={{width: 75, height: 75}}
              resizeMode="center"
              source={require('../assets/logo.png')}
            />
          </View>

          <View
            style={{
              width: '90%',
              marginHorizontal: 20,
              marginTop: 10,
              flex: 2,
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
            <TextBox
              style={{
                fontSize: 24,
                textAlign: 'center',
                color: colors.skyblue,
                marginBottom: spacing(20),
              }}>
              {'LOGIN'}
            </TextBox>
            {/* <Text style={{ margin: 20, fontSize: 16 }}>Phone Number</Text> */}
            <TextInput
              autoFocus={true}
              selectionColor={colors.primary}
              placeholder="Phone Number"
              placeholderTextColor={colors.gray}
              keyboardType="phone-pad"
              maxLength={10}
              value={mobile}
              style={{
                paddingVertical: 5,
                paddingHorizontal: 20,
                borderRadius: 10,
                fontSize: 16,
                borderWidth: 0.75,
                textAlign: 'center',
                borderColor: colors.primary,
                color: colors.white,
                backgroundColor: colors.background2,
              }}
              onChangeText={text => setMobile(text)}
            />
            {/* <Text style={{ margin: 20, fontSize: 16 }}>Password</Text> */}
            <TextInput
              selectionColor={colors.primary}
              placeholder="Enter Password"
              placeholderTextColor={colors.gray}
              secureTextEntry={true}
              value={password}
              style={{
                marginTop: 20,
                paddingVertical: 5,
                paddingHorizontal: 20,
                borderRadius: 10,
                fontSize: 16,
                borderWidth: 0.75,
                textAlign: 'center',
                borderColor: colors.primary,
                color: colors.white,
                backgroundColor: colors.background2,
              }}
              onChangeText={text => setPassword(text)}
            />
            {error && (
              <TextBox
                style={{
                  fontSize: 16,
                  margin: 15,
                  color: '#f00',
                  textAlign: 'center',
                }}>
                {errorMsg}
              </TextBox>
            )}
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
                      width: '100%',
                      // borderRadius: 5,

                      alignItems: 'center',
                      justifyContent: 'center',
                      // backgroundColor: colors.primary,
                    }}
                    onPress={onPressLogin}>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      Login Now
                    </TextBox>
                  </TouchableOpacity>
                )}
              </LinearGradient>
            </View>
            {/* {loading ? (
            <View style={{marginTop: 30, height: 40}}>
              <ActivityIndicator size={'large'}></ActivityIndicator>
            </View>
          ) : (
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{marginTop: 30, borderRadius: 20}}>
              <TouchableOpacity
                style={{
                  width: 'auto',
                  borderRadius: 5,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                onPress={onPressLogin}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  LOGIN
                </TextBox>
              </TouchableOpacity>
            </LinearGradient>
          )} */}
            <View style={{alignItems: 'flex-end', marginTop: spacing(20)}}>
              {/* <TextBox style={{color: colors.white, fontSize: 12}}>
            Forget Password ?
          </TextBox> */}
              <TextBox
                onPress={() => {
                  props.navigation.navigate('ForgetPassword');
                }}
                style={{
                  color: colors.primary,
                  fontWeight: 'bold',
                  fontSize: 14,
                  textAlign: 'right',
                }}>
                RESET PASSWORD
              </TextBox>
            </View>
          </View>
        </KeyboardAvoidingView>

        <View
          style={{
            alignItems: 'center',
            marginTop: spacing(30),
            flexDirection: 'row',
            justifyContent: 'center',
          }}>
          <TextBox style={{color: colors.white, fontSize: 12}}>
            Don't have an account ?
          </TextBox>
          <TextBox
            onPress={() => {
              props.navigation.navigate('Register');
            }}
            style={{
              color: colors.primaryLight,
              fontWeight: 'bold',
              fontSize: 14,
              marginLeft: 5,
            }}>
            REGISTER NOW
          </TextBox>
        </View>
        <View style={{marginTop: spacing(30)}}>
          {!loading ? <MyCarouselImage adsList={adsList} /> : null}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
