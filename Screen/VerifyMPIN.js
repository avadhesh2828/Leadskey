import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Alert,
  Linking,
  NativeEventEmitter,
  NativeModules,
  Platform,
  Keyboard,
  BackHandler,
} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import {getAdvertisementByPage, processLoginMPIN} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import TextBox from '../Components/textBox';
import SmoothPinCodeInput from 'react-native-smooth-pincode-input';
import {colors, spacing} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import ConfirmationDialog from '../Components/confirmationDialog';
import VersionCheck from 'react-native-version-check';
import MyCarouselImage from '../Components/ParallaxImageSlider/imageSlider';
import HyperSdkReact from 'hyper-sdk-react';
import getAppConfig from '../config/appconfig';
import {orderAPI, refundAPI, sessionAPI} from '../api/juspay';

export default function VerifyMPIN(props) {
  // const {user, isRecording, callRecording, onCall, onUploaded} = useUserInfo();
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [mpin, setMPin] = useState();
  const {onLogin, logout, fcmToken, user, isRecording} = useUserInfo();
  console.log('LoGED DATA', user);
  const phone = props.navigation.getParam('phone') || user.mobile;

  const [showDialog, setShowDialog] = useState(false);
  const [showDialog2, setShowDialog2] = useState(false);
  const [adsList, setAdsList] = useState([]);

  useEffect(() => {
    setLoading(true);
    getAdvertisementByPage({
      page_id: 4,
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

  // useEffect(async () => {
  //   setLoading(true);
  //   await refundAPI(
  //     {
  //       unique_request_id: 'aba_145554',
  //       amount: 1,
  //     },
  //     'abhdygd_hsgdg-sdajhjd10225',
  //   )
  //     .then(data => {
  //       // if (data?.status) {

  //       // setFatherName(data.responseData.father_name);
  //       // setEmail(data.responseData.email);
  //       // setAddress(data.responseData.address);
  //       console.log('Youtube Video of user ', data);
  //       // }
  //     })
  //     .catch(er => {
  //       console.log('Error', er);
  //     })
  //     .finally(() => {
  //       console.log('Youtube Video finally bllock');
  //       setLoading(false);
  //     });
  // }, []);

  // useEffect(() => {
  //   if (__DEV__ && user.mobile) onPressLogin();
  // }, [user.mobile]);
  useEffect(() => {
    getLatestVersion();
    // initiateJusPay();
  }, []);

  const getLatestVersion = async () => {
    try {
      const {isNeeded, storeUrl} = await VersionCheck.needUpdate({
        country: 'in',
      });
      if (isNeeded) {
        Alert.alert(
          'New version available',
          'Please update app to new version to continue.',
          [
            {
              text: 'Update Now',
              onPress: () => Linking.openURL(storeUrl),
            },
          ],
          {cancelable: false},
        );
      }
    } catch (error) {
      // crashlytics().recordError(error);
      console.log('checkVersion', error);
    }
  };

  function onHomePress() {
    isRecording
      ? props.navigation.dispatch(
          StackActions.reset({
            index: 0,
            actions: [NavigationActions.navigate({routeName: 'MarketingCall'})],
          }),
        )
      : props.navigation.dispatch(
          StackActions.reset({
            index: 0,
            actions: [NavigationActions.navigate({routeName: 'Home'})],
          }),
        );
  }

  function onPressLogin() {
    console.log('login details', phone, mpin);
    if (!mpin) {
      setError(true);
      setErrorMsg('Please enter MPIN');
      return;
    }
    try {
      setLoading(true);
      setError(false);
      setErrorMsg('');
      console.log('setMpin to setAccounttransferpin', phone, mpin);
      processLoginMPIN(phone, mpin)
        .then(data => {
          console.log('processLogin', data);
          if (data.status) {
            // onLogin(data.responseData);
            // props.navigation.navigate("Home", { phone });
            onHomePress();
          } else {
            setError(true);
            setErrorMsg('Invalid m-PIN !');
          }
        })
        .catch(error => {
          // alert;
          console.log('Error in m-PIN validation', error);
          setError(true);
          setMPin('');

          error?.response?.data?.message
            ? setErrorMsg(error?.response?.data?.message)
            : setErrorMsg('Invalid m-PIN !');

          if (error?.response?.data?.message != 'Invalid MPIN') {
            setShowDialog(true);
          }
        })
        .finally(() => setLoading(false));
    } catch (error) {
      console.log('error', error);
    }
  }

  const initiateJusPay = async () => {
    Keyboard.dismiss();
    // const amount_in_paise = Number(5);

    // if (amount_in_paise === 0) {
    //   setFieldTouched('amount', true, false);
    //   setFieldError('amount', 'Please enter a valid amount');
    //   return;
    // }

    // const valueCheck = cartValue - user?.wallet_balance;

    // if (amount_in_paise < valueCheck) {
    //   setFieldTouched('amount', true, false);
    //   setFieldError('amount', `Please recharge Rs.${valueCheck} to process the order.`);
    //   return;
    // }

    // if (minAmount > amount_in_paise) {
    //   setFieldTouched('amount', true, false);
    //   setFieldError('amount', `Minimun recharge must be ₹${minAmount} to avail cashback promo.`);
    //   return;
    // }

    try {
      setLoading(true);
      processPayment();
    } catch (error) {
      setLoading(false);
    }
  };

  const processPayment = async () => {
    try {
      const amount_in_paise = Number(5);

      const data = {
        amount_in_paise,
        phone: user?.mobile,
      };

      // getAdvertisementByPage()
      //   .then(data => {
      //     if (data?.status) {
      //       HyperSdkReact.process(JSON.stringify(sdk_payload));
      //     }
      //   })
      //   .catch(er => {
      //     console.log('Error', er);
      //   })
      //   .finally(() => {
      //     console.log('Youtube Video finally bllock');
      //     setLoading(false);
      //   });
      HyperSdkReact.process(
        JSON.stringify({
          requestId: '7909a73722dd4cad90ec5dbc359c3121',
          service: 'in.juspay.hyperpay',
          payload: {
            action: 'quickPay',
            amount: '1.0',
            clientAuthToken: 'tkn_f0929d90bb564379bbcc24e0441dab59',
            clientAuthTokenExpiry: '2024-09-08T17:54:22Z',
            clientId: 'varini',
            collectAvsInfo: false,
            currency: 'INR',
            customerEmail: 'test@gmail.com',
            customerId: 'dummycustomer1',
            customerPhone: '9999999912',
            environment: 'production',
            merchantId: 'varini',
            orderId: 'neko3pgdhxn-x8_rhh1',
            service: 'in.juspay.hyperpay',
          },
        }),
      );

      //   await fetchJuspaySession(data);

      // const {payload = {}} = sdk_payload;
      // orderId = payload?.orderId;
    } catch (error) {
      console.log('error', error);
      setLoading(false);
    }
  };

  const handleHyperEvent = async resp => {
    var data = JSON.parse(resp);

    var event = data.event || '';
    switch (event) {
      case 'show_loader':
        // show some loader here
        // console.log('show some loader here');
        break;
      case 'hide_loader':
        // hide the loader
        // console.log('hide the loader');
        break;
      case 'initiate_result':
        var {status} = data?.payload || {};
        if (status === 'success') {
          //handle success
        }
        break;
      case 'process_result':
        const {payload = {}} = data;
        if (payload?.status === 'charged') {
          try {
            console.log('payload', payload);
            // const reqPayload = {
            //   transaction_id: orderId,
            //   phone: user?.phone,
            // };
            // await validateJuspayOrder(reqPayload);
            // Recharge Completed Events
          } catch (error) {
            console.log(error);
          }
        } else if (payload?.status === 'user_aborted') {
          console.log('eror', error);
        }

        setLoading(false);
        break;
      default:
        break;
    }
  };

  const handleOnBackButtonPressed = () => {
    return !HyperSdkReact.isNull() && HyperSdkReact.onBackPressed();
  };

  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(NativeModules.HyperSdkReact);
    const eventListener = eventEmitter.addListener(
      'HyperEvent',
      handleHyperEvent,
    );

    BackHandler.addEventListener(
      'hardwareBackPress',
      handleOnBackButtonPressed,
    );

    return () => {
      eventListener.remove();
      BackHandler.removeEventListener('hardwareBackPress', () => null);
    };
  }, []);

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
      <View style={styles.container}>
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
              margin: 5,
              flex: 1.2,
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
              // paddingVertical: spacing(30),
              // justifyContent: 'center',
              // alignItems: 'center',
            }}>
            <TextBox
              style={{
                fontSize: 24,
                textAlign: 'center',
                color: colors.skyblue,
                marginVertical: spacing(20),
              }}>
              {' MPIN'}
            </TextBox>
            <View
              style={{
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                marginVertical: spacing(15),
              }}>
              <SmoothPinCodeInput
                password
                mask="﹡"
                cellSize={36}
                codeLength={4}
                cellSpacing={15}
                textStyle={{color: colors.white, fontSize: 24}}
                cellStyle={{
                  borderWidth: 0.75,
                  borderRadius: 5,
                  borderColor: colors.primary,
                  backgroundColor: colors.background2,
                  width: 40,
                  height: 40,
                  marginVertical: spacing(20),
                }}
                cellStyleFocused={{
                  borderColor: colors.primary,
                  backgroundColor: colors.white,
                }}
                value={mpin}
                onTextChange={password => setMPin(password)}
              />
            </View>
            {error && (
              <TextBox
                style={{
                  fontSize: 12,
                  marginTop: 10,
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
                marginVertical: spacing(15),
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
                    onPress={onPressLogin}>
                    <TextBox
                      style={{
                        color: '#fff',
                        fontWeight: 'bold',
                        fontSize: 17,
                      }}>
                      VERIFY
                    </TextBox>
                  </TouchableOpacity>
                )}
              </LinearGradient>
            </View>
            <View
              style={{
                // flex: 1,

                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: spacing(30),
              }}>
              <TouchableOpacity
                onPress={() => {
                  setShowDialog2(true);
                }}>
                <TextBox
                  style={{
                    color: colors.primary,
                    // fontWeight: 'bold',
                    fontSize: 16,
                    // textAlign: 'center',
                  }}>
                  Logout
                </TextBox>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  props.navigation.navigate('ForgetMpin');
                }}>
                <TextBox
                  style={{
                    color: colors.primary,
                    // fontWeight: 'bold',
                    fontSize: 16,
                    // textAlign: 'center',
                  }}>
                  Reset MPIN
                </TextBox>
              </TouchableOpacity>
            </View>
            {/* {loading?(<View style={{ width: "80%", marginTop: 40 }}><ActivityIndicator size={"large"}/></View>):(<View style={{ width: "80%", marginTop: 40 }}>
            <TouchableOpacity
              style={{
                width: "auto",
                borderRadius: 5,
                height: 40,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.primaryLight,
              }}
              onPress={onPressLogin}
            >
              <TextBox style={{ color: "#fff", fontWeight: "500", fontSize: 14 }}>
                CONFIRM
              </TextBox>
            </TouchableOpacity>
          </View>)} */}
          </View>

          <View style={{flex: 2, marginTop: spacing(30)}}>
            {!loading ? <MyCarouselImage adsList={adsList} /> : null}
          </View>
        </View>

        <ConfirmationDialog
          visible={showDialog}
          // onRequestClose={() => setShowDialog(false)}
          title="Your Sesson has been expired .Please login again to continue "
          hideCancel
          confirmText={'OK'}
          onConfirm={() => {
            setShowDialog(false);
            logout();
          }}
        />
        <ConfirmationDialog
          visible={showDialog2}
          onRequestClose={() => setShowDialog2(false)}
          title="Are you sure to logout?"
          onConfirm={() => {
            setShowDialog2(false);
            logout();
          }}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: colors.background,
    width: '100%',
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
