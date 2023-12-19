import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ImagePicker from 'react-native-image-crop-picker';
import {updateIDProofs, getIdDetails} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import Toast from 'react-native-toast-message';
import {NavigationActions, StackActions} from 'react-navigation';
import Loader from '../Components/loader';
import {colors} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import TextBox from '../Components/textBox';
import getAppConfig from '../config/appconfig';

export default function IDProofs(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const {logout, user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [updating, setUpdating] = useState(false);
  const [pan_no, setPan_no] = useState('');
  const [aadhar_no, setAadhar_no] = useState('');
  const [imagePan, setImagePan] = useState(null);
  const [imageAadhar, setImageAadhar] = useState(null);
  const [loading, setLoading] = useState(false);

  const [imageAPIPan, setImageAPIPan] = useState(null);
  const [imageAPIAadhar, setImageAPIAadhar] = useState(null);

  const getIdData = () => {
    setLoading(true);
    setError(false);
    setErrorMessage('');
    getIdDetails(phone, mpin)
      .then(data => {
        if (data.status) {
          console.log('Id Details of user ', data.responseData);
          setPan_no(data?.responseData?.pan_no);
          setImageAPIPan(
            `${siteBaseUrl}/public/pancards/` + data?.responseData?.pan_card,
          );
          setAadhar_no(data?.responseData?.aadhar_no);
          setImageAPIAadhar(
            `${siteBaseUrl}/public/aadharcards/` +
              data?.responseData?.aadhar_card,
          );
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Id Details finally bllock');
        setLoading(false);
      });
  };

  useEffect(() => {
    getIdData();
  }, []);

  function onSubmit() {
    setErrorMessage('');
    setError(false);
    setUpdating(true);

    if (pan_no === '' || !imagePan || aadhar_no === '' || !imageAadhar === '') {
      setErrorMessage('Fill all fields!');
      setError(true);
      return;
    }

    console.log('imageAadhar', {imageAadhar, imagePan});
    const imageData = new FormData();
    imageData.append('mobile', phone);
    imageData.append('mpin', mpin);
    imageData.append('pan_no', pan_no);
    imageData.append('pan_card', {
      uri: imagePan.path,
      name: 'pan_card.jpg',
      filename: 'pancard.jpg',
      type: 'image/jpg',
    });
    imageData.append('aadhar_no', aadhar_no);
    imageData.append('aadhar_card', {
      uri: imageAadhar.path,
      name: 'adhar_card.jpg',
      filename: 'adharcard.jpg',
      type: 'image/jpg',
    });
    console.log('imageData is ', imageData);
    updateIDProofs(imageData)
      .then(data => {
        // console.log("ID Proofs of user ",phone,mpin,pan_no,imagePan.uri,aadhar_no,imageAadhar.uri);
        if (data?.status) {
          Toast.show({
            type: 'success',
            text1: 'ID Proofs Upload successfully',
          });
          // console.log("ID Proofs successfully ",phone,mpin,pan_no,imagePan.uri,aadhar_no,imageAadhar.uri);
          props.navigation.dispatch(
            StackActions.reset({
              index: 0,
              actions: [
                NavigationActions.navigate({routeName: 'Profile', params: {}}),
              ],
            }),
          );
        } else {
          Toast.show({
            type: 'error',
            text1: 'ID Proofs  not Upload !',
          });
        }
      })
      .catch(er => {
        console.log(er);
        Toast.show({
          type: 'error',
          text1: 'Error arrive at Server  !',
        });
      })
      .finally(() => {
        setUpdating(false);
      });
  }

  console.log('PAN', imagePan);
  console.log('Aadhar', imageAadhar);

  const pickSingle = (cropit, circular = false, isPAN, mediaType) => {
    ImagePicker.openPicker({
      width: 500,
      height: 500,
      cropping: cropit,
      cropperCircleOverlay: circular,
      sortOrder: 'none',
      compressImageMaxWidth: 1000,
      compressImageMaxHeight: 1000,
      compressImageQuality: 1,
      compressVideoPreset: 'MediumQuality',
      includeExif: true,
      cropperStatusBarColor: 'white',
      cropperToolbarColor: 'white',
      cropperActiveWidgetColor: 'white',
      cropperToolbarWidgetColor: '#3498DB',
    })
      .then(image => {
        console.log('received image', image);
        console.log('isPAN', isPAN);
        if (isPAN === true) {
          setImagePan(image);
        } else if (isPAN === false) {
          setImageAadhar(image);
        }
      })
      .catch(e => {
        console.log(e);
        // Alert.alert(e.message ? e.message : e);
      });
  };
  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <KeyboardAvoidingView
        style={{
          alignItems: 'center',
          flex: 1,
          padding: 10,
          justifyContent: 'space-around',
        }}>
        {loading ? (
          <View style={{width: '80%', marginHorizontal: 20, marginTop: 30}}>
            <Loader large />
          </View>
        ) : (
          <View style={{width: '80%', marginHorizontal: 20, marginTop: 30}}>
            {/* <Text style={{ margin: 20, fontSize: 16 }}>Phone Number</Text> */}
            <TextInput
              autoFocus={true}
              selectionColor={colors.primary}
              placeholder="PAN Number"
              placeholderTextColor={colors.white}
              keyboardType="numeric"
              style={{
                paddingVertical: 5,
                paddingHorizontal: 20,
                borderRadius: 5,
                fontSize: 16,
                borderWidth: 1,
                borderColor: colors.primary,
                color: colors.white,
                backgroundColor: colors.background2,
              }}
              value={pan_no}
              onChangeText={text => {
                setPan_no(text);
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                marginVertical: 20,
                alignItems: 'center',
              }}>
              <TouchableOpacity
                style={{flex: 1}}
                onPress={() => {
                  pickSingle(true, true, true);
                }}>
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    borderRadius: 15,
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 5,
                  }}>
                  <Text style={{color: '#fff', fontSize: 12}}>UPLOAD</Text>
                </LinearGradient>
              </TouchableOpacity>
              <View
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  height: 50,
                  width: 50,
                }}>
                {/* {console.log("PAN Link is ",imagePan?.path)} */}
                {imagePan ? (
                  <Image
                    source={{uri: `${imagePan?.path}`}}
                    style={{height: 50, width: 50}}
                  />
                ) : loading ? null : (
                  <Image
                    source={{uri: `${imageAPIPan}`}}
                    style={{height: 50, width: 50}}
                  />
                )}

                {console.log('Image API Pan', imageAPIPan)}
                {/* {imagePan ? <Ionicons name="checkmark-circle" size={16} color="green" />:null} */}
              </View>
            </View>
            <TextInput
              selectionColor={colors.primary}
              placeholder="Adhaar Number"
              placeholderTextColor={colors.white}
              keyboardType="number-pad"
              style={{
                paddingVertical: 5,
                paddingHorizontal: 20,
                borderRadius: 5,
                fontSize: 16,
                borderWidth: 1,
                borderColor: colors.primary,
                color: colors.white,
                backgroundColor: colors.background2,
              }}
              value={aadhar_no}
              onChangeText={text => {
                setAadhar_no(text);
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                marginVertical: 20,
                alignItems: 'center',
              }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                }}
                onPress={() => {
                  pickSingle(true, true, false);
                }}>
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    borderRadius: 15,
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 5,
                  }}>
                  <Text style={{color: '#fff', fontSize: 12}}>UPLOAD</Text>
                </LinearGradient>
              </TouchableOpacity>
              <View
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  height: 50,
                  width: 50,
                }}>
                {imageAadhar ? (
                  <Image
                    source={{uri: `${imageAadhar?.path}`}}
                    style={{height: 50, width: 50}}
                  />
                ) : loading ? null : (
                  <Image
                    source={{uri: `${imageAPIAadhar}`}}
                    style={{height: 50, width: 50}}
                  />
                )}
                {console.log('Image API Aadhar', imageAPIAadhar)}
                {/* {imageAadhar ?<Ionicons name="checkmark-circle" size={16} color="green" />:null} */}
              </View>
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
                {updating ? (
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
                    onPress={onSubmit}>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      SUBMIT
                    </TextBox>
                  </TouchableOpacity>
                )}
              </LinearGradient>
            </View>
          </View>
        )}

        {/* <View style={{ alignItems: "center" }}>
          <Text style={{ color: "#000" }}>Already have an account?</Text>
          <Text style={{ color: colors.primary, fontWeight: "bold", fontSize: 16 }}>
            Login here
          </Text>
        </View> */}
        <View></View>
      </KeyboardAvoidingView>
    </View>
  );
}
