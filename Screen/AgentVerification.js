import React, {useState, useEffect} from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import {
  getBankDetails,
  getKycDetails,
  getProfileAgentStatus,
  updateAgentBankDetails,
  updateBankDetails,
} from '../api/auth';
import Loader from '../Components/loader';
import {useUserInfo} from '../contexts/userInfo';
import Toast from 'react-native-toast-message';
import TextBox from '../Components/textBox';
import {colors, spacing} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import CustomTextInput from '../Components/CustomTextInput';
import {
  authTokenForBankDetailsVerification,
  authTokenVerifyForBankDetailsVerification,
  verifyAadhaarSendOTP,
  verifyAadhaarSubmitOTP,
  verifyBankDetails,
} from '../api/verification';
import {verifyPAN} from '../api/verification';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import PopupView from '../Components/popup';

export default function AgentVerification(props) {
  const {logout, user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const {selectedValue, getKycData} = props.navigation?.state?.params;

  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [pan, setPAN] = useState('');
  const [aadhar, setAadhar] = useState('');
  const [bank_ac_no, setBank_ac_no] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [bank_name, setBank_name] = useState('');
  const [branch_name, setBranch_name] = useState('');
  const [bank_city, setBank_city] = useState('');
  const [bank_state, setBank_state] = useState('');
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [authToken, setAauthToken] = useState('');
  const [otp, setOtp] = useState('');
  const [referId, setReferId] = useState('');
  const [showDialog, setShowDialog] = useState(false);

  console.log('selectedValue', selectedValue, getKycData);
  useEffect(() => {
    getBankData();
  }, []);

  const getBankData = () => {
    setLoading(true);
    authTokenForBankDetailsVerification()
      .then(res => {
        if (res.status) {
          authTokenVerifyForBankDetailsVerification(res?.data?.data?.token)
            .then(data => {
              if (data.status) {
                setAauthToken(res?.data?.data?.token);
                console.log('Auth of user ', res?.data?.data?.token);
              } else {
                getBankData();
              }
            })
            .catch(er => {
              console.log(er);
              getBankData();
            });
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Bank Details finally bllock');
        setLoading(false);
      });
  };

  const verifyBankData = () => {
    setLoading(true);
    verifyBankDetails(
      {
        phone: phone,
        name: bank_name,
        bankAccount: bank_ac_no,
        ifsc: ifsc,
      },
      authToken,
    )
      .then(data => {
        if (data.status) {
          // setVerifyDetails({...verifyDetails, ['bank']: true});
          if (!data?.valid) {
            Toast.show({
              type: 'error',
              text1: 'Please check bank details',
            });
            return;
          }
          Toast.show({
            type: 'success',
            text1: 'Bank Details Verify successfully ',
          });
          onSubmit({
            mobile: phone,
            mpin: mpin,
            bank_ac_no: bank_ac_no,
            ifsc_code: ifsc,
            bank_name: bank_name,
          });
          console.log('Auth of user ', data);
        }
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Please check bank details',
        });
        console.log(er);
      })
      .finally(() => {
        console.log('Bank Details finally bllock');
        setLoading(false);
      });
  };

  const getPANDetails = () => {
    setLoading(true);
    verifyPAN(pan)
      .then(data => {
        if (data.status) {
          // setVerifyDetails({...verifyDetails, ['pan']: true});
          console.log('Auth of user ', data);
          if (!data?.data?.valid) {
            Toast.show({
              type: 'error',
              text1: 'Please check PAN number',
            });
            return;
          }
          Toast.show({
            type: 'success',
            text1: 'PAN Number Verify successfully ',
          });
          onSubmit({
            mobile: phone,
            mpin: mpin,
            pan_no: pan,
          });
        }
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Please check PAN number',
        });
        console.log('er', er);
      })
      .finally(() => {
        console.log('Bank Details finally bllock');
        setLoading(false);
      });
  };

  const sendAadharOtp = () => {
    setLoading(true);
    verifyAadhaarSendOTP(aadhar)
      .then(data => {
        if (data.status) {
          console.log('Auth of user ', data);
          Toast.show({
            type: 'success',
            text1: 'Otp send successfully ',
          });
          setReferId(data?.data?.ref_id);
          setShowDialog(true);
        }
      })
      .catch(er => {
        setShowDialog(false);
        Toast.show({
          type: 'error',
          text1: 'Please check your aadhar number',
        });
        console.log(er);
      })
      .finally(() => {
        console.log('Bank Details finally bllock');
        setLoading(false);
      });
  };

  const verifyAadharOtp = () => {
    setLoading(true);
    verifyAadhaarSubmitOTP(otp, referId)
      .then(data => {
        if (data.status) {
          // setVerifyDetails({...verifyDetails, ['aadhar']: true});
          console.log('Auth of user ', data);
          Toast.show({
            type: 'success',
            text1: 'Otp verified successfully ',
          });
          setShowDialog(false);
          onSubmit({
            mobile: phone,
            mpin: mpin,
            aadhar_no: aadhar,
          });
        }
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Please check your Otp',
        });
        console.log(er);
      })
      .finally(() => {
        console.log('Bank Details finally bllock');
        setLoading(false);
      });
  };

  function onSubmit(payload) {
    setErrorMessage('');
    setError(false);
    setUpdating(true);

    //     if (

    //      pan
    // aadhar
    // bank_ac_no
    // ifsc
    // bank_name
    // branch_name
    // bank_city
    // bank_state
    //     ) {
    //       setErrorMessage('Fill all fields!');
    //       setError(true);
    //       setUpdating(false);
    //       return;
    //     }
    updateAgentBankDetails(payload)
      .then(data => {
        console.log('Bank Details of user ', data);
        if (data.status) {
          // Toast.show({
          //   type: 'success',
          //   text1: 'Bank Details Updated successfully',
          // });

          // props.navigation.dispatch(
          //   StackActions.reset({
          //     index: 0,
          //     actions: [
          //       NavigationActions.navigate({
          //         routeName: 'AgentLandingScreen',
          //         params: {},
          //       }),
          //     ],
          //   }),
          // );
          getKycData();
          props.navigation.goBack();
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setUpdating(false);
      });
  }

  return (
    <>
      {loading ? (
        <View
          style={{
            flex: 1,
            width: '100%',
            justifyContent: 'center',
            backgroundColor: colors.background,
          }}>
          <Loader large />
        </View>
      ) : (
        <View
          style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
          <KeyboardAvoidingView
            style={{
              alignItems: 'center',
              padding: 10,
              justifyContent: 'space-around',
            }}>
            {selectedValue === 1 ? (
              <View
                style={{
                  // flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginHorizontal: spacing(20),
                  width: '90%',
                }}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 16}}>
                  Enter Aadhaar Details
                </TextBox>
                <CustomTextInput
                  value={aadhar}
                  placeholder={'Aadhar Number'}
                  onChangeText={text => setAadhar(text)}
                  maxLength={12}
                />
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    marginTop: 30,
                    borderRadius: 20,
                    width: '40%',
                    height: 40,
                    alignContent: 'center',
                    justifyContent: 'center',
                  }}>
                  <TouchableOpacity
                    style={{
                      width: 'auto',
                      // borderRadius: 5,

                      alignItems: 'center',
                      justifyContent: 'center',
                      // backgroundColor: colors.primary,
                    }}
                    onPress={() =>
                      onSubmit({
                        mobile: phone,
                        mpin: mpin,
                        aadhar_no: aadhar,
                      })
                    }>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      Verify
                    </TextBox>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            ) : null}
            {selectedValue === 2 ? (
              <View
                style={{
                  // flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginHorizontal: spacing(20),
                  width: '90%',
                }}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 16}}>
                  Enter PAN Details
                </TextBox>
                <CustomTextInput
                  value={pan}
                  placeholder={'PAN Number'}
                  onChangeText={text => setPAN(text)}
                  maxLength={10}
                />

                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    marginTop: 30,
                    borderRadius: 20,
                    width: '40%',
                    height: 40,
                    alignContent: 'center',
                    justifyContent: 'center',
                  }}>
                  <TouchableOpacity
                    style={{
                      width: 'auto',
                      // borderRadius: 5,

                      alignItems: 'center',
                      justifyContent: 'center',
                      // backgroundColor: colors.primary,
                    }}
                    onPress={() =>
                      onSubmit({
                        mobile: phone,
                        mpin: mpin,
                        pan_no: pan,
                      })
                    }>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      Verify
                    </TextBox>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            ) : null}
            {selectedValue === 3 ? (
              <View
                style={{
                  // flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginHorizontal: spacing(20),
                  width: '90%',
                }}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 16}}>
                  Enter Bank Details
                </TextBox>
                <CustomTextInput
                  value={bank_name}
                  placeholder={'Account Holder Name'}
                  onChangeText={text => setBank_name(text)}
                />
                <CustomTextInput
                  value={bank_ac_no}
                  placeholder={'Account Number'}
                  onChangeText={text => setBank_ac_no(text)}
                />
                <CustomTextInput
                  value={ifsc}
                  placeholder={'IFSC Code'}
                  onChangeText={text => setIfsc(text)}
                />

                {/* <CustomTextInput
              value={bank_city}
              placeholder={'Bank City'}
              onChangeText={text => setBank_city(text)}
            />
            <CustomTextInput
              value={branch_name}
              placeholder={'Branch Name'}
              onChangeText={text => setBranch_name(text)}
            /> */}
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    marginTop: 30,
                    borderRadius: 20,
                    width: '40%',
                    height: 40,
                    alignContent: 'center',
                    justifyContent: 'center',
                  }}>
                  <TouchableOpacity
                    style={{
                      width: 'auto',
                      // borderRadius: 5,

                      alignItems: 'center',
                      justifyContent: 'center',
                      // backgroundColor: colors.primary,
                    }}
                    onPress={() =>
                      onSubmit({
                        mobile: phone,
                        mpin: mpin,
                        bank_ac_no: bank_ac_no,
                        ifsc_code: ifsc,
                        bank_name: bank_name,
                      })
                    }>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      Verify
                    </TextBox>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            ) : null}
          </KeyboardAvoidingView>
          <PopupView
            onRequestClose={() => setShowDialog(false)}
            visible={showDialog}
            cardStyle={{
              width: '85%',
              paddingVertical: spacing(20),
              backgroundColor: colors.background,
              borderRadius: spacing(20),
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <TextBox
              style={{color: colors.white, fontSize: 18, marginVertical: 5}}
              textAlign="center">
              Enter Your Otp
            </TextBox>
            <CustomTextInput
              value={otp}
              placeholder={'Otp'}
              onChangeText={text => setOtp(text)}
            />
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{
                marginTop: 30,
                borderRadius: 20,
                width: '40%',
                height: 40,
                alignContent: 'center',
                justifyContent: 'center',
              }}>
              <TouchableOpacity
                style={{
                  width: 'auto',
                  // borderRadius: 5,

                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                onPress={() => verifyAadharOtp()}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  verify Otp
                </TextBox>
              </TouchableOpacity>
            </LinearGradient>
          </PopupView>
        </View>
      )}
    </>
  );
}
