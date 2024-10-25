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
import {sendMobileOTP} from '../Services/RequestService';
import {useUserInfo} from '../contexts/userInfo';
import {colors, spacing} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import TextBox from '../Components/textBox';
import MyCarouselImage from '../Components/ParallaxImageSlider/imageSlider';
import {getAdvertisementByPage} from '../api/auth';

export default function RegisterScreen(props) {
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [adsList, setAdsList] = useState([]);

  useEffect(() => {
    setLoading(true);
    getAdvertisementByPage({
      page_id: 3,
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

  function onRegister() {
    if (phone.length !== 10) {
      setError(true);
    } else {
      setLoading(true);
      sendMobileOTP(phone)
        .then(data => {
          console.log('After Send OTP', data);
          if (data.status) {
            // Proceed with OTP Verification and send the reference_code and phone to the next screen
            console.log('Register response', data);
            props.navigation.navigate('Verification', {
              phone: data.responseData.mobile,
              otp: data.responseData.otp,
              // reference_code: data.responseData.mobile,
            });
          } else {
            //Alert the error
            setMessage(data.message.mobile);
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
              flex: 0.7,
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
              {'Enter a mobile no.'}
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
                borderWidth: 0.75,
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
            {error && (
              <Text style={{color: '#f00', padding: 5}}>
                Phone number not valid!
              </Text>
            )}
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
                    onPress={onRegister}>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      Validate
                    </TextBox>
                  </TouchableOpacity>
                )}
              </LinearGradient>
            </View>

            {/* {loading?(<View style={{ marginTop: 20 ,height: 40}}><ActivityIndicator size={"large"} ></ActivityIndicator></View>):(<View style={{ marginTop: 20,height: 40 }}>
            <TouchableOpacity
              style={{
                width: "auto",
                borderRadius: 5,
                height: 40,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.primary,
              }}
              onPress={onRegister}
            >
              <Text style={{ color: "#fff", fontWeight: "500", fontSize: 16 }}>
                REGISTER
              </Text>
            </TouchableOpacity>
          </View>)} */}
          </View>

          {/* <View
            style={{
              alignItems: 'center',
              flexDirection: 'row',
              marginTop: spacing(30),
            }}>
            <Text style={{color: 'red'}}>{message}</Text>
            <Text style={{color: colors.white, fontSize: 14}}>
              Already have an account?
            </Text>
            <Text
              onPress={() => {
                props.navigation.navigate('Login');
              }}
              style={{
                color: colors.primary,
                fontWeight: 'bold',
                fontSize: 18,
                marginLeft: 5,
              }}>
              LOGIN
            </Text>
          </View> */}
          <View style={{marginTop: spacing(70), flex: 1}}>
            {!loading ? <MyCarouselImage adsList={adsList} /> : null}
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}
