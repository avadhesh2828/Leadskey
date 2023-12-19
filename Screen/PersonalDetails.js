import React, {useState, useEffect} from 'react';
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import {getPersonalDetails, updatePersonalDetails} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import Toast from 'react-native-toast-message';
import {NavigationActions, StackActions} from 'react-navigation';
import { colors } from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import TextBox from '../Components/textBox';
export default function PersonalDetails(props) {
  const {logout, user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loadingPage, setLoadingPage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    console.log('Personal Details ', phone, mpin);
    setLoadingPage(true);
    getPersonalDetails(phone, mpin)
      .then(data => {
        if (data.status) {
          setName(data.responseData.investor_name);
          setFatherName(data.responseData.father_name);
          setEmail(data.responseData.email);
          setAddress(data.responseData.address);
          console.log('Personal Details of user ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Personal Details finally bllock');
        setLoadingPage(false);
      });
  }, []);

  function onSubmit() {
    setErrorMessage('');
    setError(false);
    setLoading(true);

    if (name === '' || fatherName === '' || email === '' || address === '') {
      setErrorMessage('Fill all fields!');
      setError(true);
      return;
    }
    updatePersonalDetails(phone, mpin, name, email, fatherName, address)
      .then(data => {
        console.log(
          'Personal Details of user ',
          phone,
          mpin,
          name,
          email,
          fatherName,
          address,
        );
        if (data.status) {
          Toast.show({
            type: 'success',
            text1: 'Personal Details Updated successfully',
          });
          console.log(
            'Profile update successfully ',
            phone,
            mpin,
            name,
            email,
            fatherName,
            address,
          );
          props.navigation.dispatch(
            StackActions.reset({
              index: 0,
              actions: [
                NavigationActions.navigate({routeName: 'Profile', params: {}}),
              ],
            }),
          );
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <>
      {loadingPage ? (
        <View
          style={{
            flex: 1,
            width: '100%',
            alignContent: 'center',
            justifyContent: 'center',
            height: 40,
            backgroundColor:colors.background,
          }}>
          <ActivityIndicator size={'large'} color={colors.primary}></ActivityIndicator>
        </View>
      ) : (
        <View
          style={{flex: 1, width: '100%', height: 40, backgroundColor:colors.background}}>
          <KeyboardAvoidingView
            style={{
              alignItems: 'center',
              flex: 1,
              padding: 10,
              justifyContent: 'space-around',
            }}>
            {/* <View style={{justifyContent: 'center', alignItems: 'center'}}>
              <Text style={{fontSize: 26, textAlign: 'center',color:colors.white}}>
                {'Personal Details'}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  marginTop: 10,
                  color: '#aaa',
                  textAlign: 'center',
                }}>
                {'Please provide following details'}
              </Text>
            </View> */}

            <View style={{width: '80%', marginHorizontal: 20}}>
              {error && (
                <Text style={{color: '#f00', paddingBottom: 10}}>
                  {errorMessage}
                </Text>
              )}
              <TextInput
                autoFocus={true}
                selectionColor={colors.primary}
                placeholder="Full Name"
                placeholderTextColor={colors.white}
                style={{
                  paddingVertical: 5,
                  paddingHorizontal: 20,
                  borderRadius: 5,
                  fontSize: 16,
                  borderWidth: 1,
                  borderColor: colors.primary,
                  color: colors.white,
                }}
                onChangeText={text => {
                  setName(text);
                }}
                value={name}
              />
              {/* <Text style={{ margin: 20, fontSize: 16 }}>Password</Text> */}
              <TextInput
                selectionColor={colors.primary}
                placeholder="Fathers Name"
                placeholderTextColor={colors.white}
                style={{
                  marginTop: 10,
                  paddingVertical: 5,
                  paddingHorizontal: 20,
                  borderRadius: 5,
                  fontSize: 16,
                  borderWidth: 1,
                  borderColor: colors.primary,
                  color:colors.white,
                }}
                onChangeText={text => {
                  setFatherName(text);
                }}
                value={fatherName}
              />

              <TextInput
                selectionColor={colors.primary}
                placeholder="Email"
                placeholderTextColor={colors.white}
                style={{
                  marginTop: 10,
                  paddingVertical: 5,
                  paddingHorizontal: 20,
                  borderRadius: 5,
                  fontSize: 16,
                  borderWidth: 1,
                  borderColor: colors.primary,
                  color:colors.white,
                }}
                onChangeText={text => {
                  setEmail(text);
                }}
                value={email}
              />
              <TextInput
                selectionColor={colors.primary}
                placeholder="Address"
                placeholderTextColor={colors.white}
                multiline={true}
                style={{
                  marginTop: 10,
                  paddingVertical: 5,
                  paddingHorizontal: 20,
                  borderRadius: 5,
                  fontSize: 16,
                  borderWidth: 1,
                  borderColor:colors.primary,
                  color:colors.white,
                }}
                onChangeText={text => {
                  setAddress(text);
                }}
                value={address}
              />

             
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
              style={{marginTop: 30, borderRadius: 20,width:'50%',height: 40,alignContent:'center',justifyContent:'center'}}>
              {loading?(<ActivityIndicator size={'large'} color={colors.primary}></ActivityIndicator>):(  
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
              </TouchableOpacity>)}
              </LinearGradient>
          </View>
            </View>

            

            {/* <View style={{ alignItems: "center" }}>
          <Text style={{ color: "#000" }}>Already have an account?</Text>
          <Text style={{ color: colors.primary, fontWeight: "bold", fontSize: 16 }}>
            Login here
          </Text>
        </View> */}
            <View></View>
          </KeyboardAvoidingView>
        </View>
      )}
    </>
  );
}
