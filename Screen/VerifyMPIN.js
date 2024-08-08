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

  // useEffect(() => {
  //   if (__DEV__ && user.mobile) onPressLogin();
  // }, [user.mobile]);
  useEffect(() => {
    getLatestVersion();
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
    setLoading(true);
    setError(false);
    setErrorMsg('');
    console.log('login details', phone, mpin);

    if (mpin !== '') {
      console.log('setMpin to setAccounttransferpin', phone, mpin);
      processLoginMPIN(phone, mpin)
        .then(data => {
          console.log('processLogin', data);
          if (data.status) {
            // onLogin(data.responseData);
            // props.navigation.navigate("Home", { phone });
            onHomePress();
          } else {
            props.navigation.navigate('Login', {phone});
          }
        })
        .catch(error => {
          //alert
          setError(true);
          setMPin('');
          {
            error?.message
              ? setErrorMsg(error?.message)
              : setErrorMsg('Invalid m-PIN !');
          }
          console.log('Error in m-PIN validation', error);
          if (error?.response?.status === 500) {
            setShowDialog(true);
          }
        })
        .finally(() => setLoading(false));
    }
  }

  return (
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

        <View style={{flex: 1}}>
          <TextBox
            style={{fontSize: 28, textAlign: 'center', color: colors.white}}>
            {'Verify MPIN'}
          </TextBox>
          <TextBox
            style={{
              fontSize: 12,
              marginTop: 10,
              color: colors.primary,
              textAlign: 'center',
            }}>
            Please entery your MPIN to login
          </TextBox>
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
        </View>

        <View style={{flex: 1, width: '100%', alignItems: 'center'}}>
          <View style={{flex: 1, padding: 10}}>
            <SmoothPinCodeInput
              password
              mask="﹡"
              cellSize={36}
              codeLength={4}
              cellSpacing={15}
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
                  onPress={onPressLogin}>
                  <TextBox
                    style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                    CONFIRM
                  </TextBox>
                </TouchableOpacity>
              )}
            </LinearGradient>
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

        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            marginVertical: spacing(8),
          }}>
          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('ForgetMpin');
            }}>
            <TextBox
              style={{color: colors.white, fontSize: 12, textAlign: 'center'}}>
              Forgot your MPIN?
            </TextBox>
            <TextBox
              style={{
                color: colors.primary,
                fontWeight: 'bold',
                fontSize: 14,
                textAlign: 'center',
              }}>
              Reset MPIN
            </TextBox>
          </TouchableOpacity>
        </View>
        <View
          style={{flex: 0.3, alignItems: 'center', justifyContent: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              setShowDialog2(true);
            }}>
            <TextBox
              style={{
                color: colors.primary,
                fontWeight: 'bold',
                fontSize: 14,
                textAlign: 'center',
              }}>
              Logout
            </TextBox>
          </TouchableOpacity>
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
