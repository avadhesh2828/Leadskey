import React, {useState, useEffect} from 'react';
import {KeyboardAvoidingView, TouchableOpacity, View} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import {getKycDetails} from '../api/auth';
import Loader from '../Components/loader';
import {useUserInfo} from '../contexts/userInfo';

import TextBox from '../Components/textBox';
import {colors, spacing} from '../constants/appStyles';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

export default function AgentBankDetails(props) {
  const {logout, user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [loading, setLoading] = useState(false);

  const [verifyDetails, setVerifyDetails] = useState();

  useEffect(() => {
    getKycData();
  }, []);

  const getKycData = () => {
    setLoading(true);
    getKycDetails(phone, mpin)
      .then(res => {
        if (res.status) {
          setVerifyDetails(res?.responseData);
          console.log('Auth of user ', res?.responseData);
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

  const setOpenScreen = selectedValue => {
    props.navigation.navigate('AgentVerification', {
      selectedValue,
      getKycData: () => getKycData(),
    });
  };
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
              marginHorizontal: spacing(20),
              padding: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <TextBox
              style={{
                color: '#fff',

                fontSize: 16,
                marginVertical: spacing(10),
              }}>
              {'Choose an option below to verify your information'}
            </TextBox>
            <VerificationComponenet
              iconName={'fingerprint'}
              title={'Aadhaar'}
              openVerification={val => setOpenScreen(val)}
              values={verifyDetails?.aadhar_no}
              selected={1}
            />
            <VerificationComponenet
              iconName={'card-account-details-outline'}
              title={'PAN'}
              openVerification={val => setOpenScreen(val)}
              values={verifyDetails?.pan_no}
              selected={2}
            />
            <VerificationComponenet
              iconName={'bank'}
              title={'Bank Details'}
              openVerification={val => setOpenScreen(val)}
              values={verifyDetails?.bank_ac_no}
              selected={3}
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
                disabled={
                  !verifyDetails?.aadhar_no ||
                  !verifyDetails?.pan_no ||
                  !verifyDetails?.bank_ac_no
                }
                onPress={() =>
                  props.navigation.navigate('AgentsSubscriptionFee')
                }>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  Next
                </TextBox>
              </TouchableOpacity>
            </LinearGradient>
          </KeyboardAvoidingView>
        </View>
      )}
    </>
  );
}

const VerificationComponenet = ({
  iconName,
  title,
  openVerification,
  values,
  selected,
}) => {
  return (
    <TouchableOpacity
      disabled={values ? true : false}
      onPress={() => openVerification(selected)}
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.background3,
        paddingHorizontal: spacing(20),
        paddingVertical: spacing(30),
        borderRadius: spacing(10),
        marginVertical: spacing(10),
        width: '100%',
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <MaterialCommunityIcons name={iconName} size={30} color={'white'} />
        <TextBox
          style={{
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 16,
            marginLeft: spacing(10),
          }}>
          {title}
        </TextBox>
      </View>
      {values ? (
        <View
          style={{
            width: 'auto',
            // borderRadius: 5,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.lightGreen,
            padding: spacing(5),
          }}>
          <MaterialCommunityIcons
            name="check-circle-outline"
            size={16}
            color={'white'}
          />
          <TextBox
            style={{
              color: '#fff',
              fontWeight: 'bold',
              fontSize: 12,
              marginLeft: spacing(10),
            }}>
            verified
          </TextBox>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};
