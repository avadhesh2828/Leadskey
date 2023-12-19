import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {useUserInfo} from '../../../contexts/userInfo';

import Toast from 'react-native-toast-message';
import {useDebouncedCallback} from 'use-debounce';
import Loader from '../../../Components/loader';
import {
  telecallerSubscriptionFee,
  telecallerSubscriptionPaymentInit,
  zeropayTelecallerSubscription,
} from '../../../api/auth';
import {colors, fontSizes} from '../../../constants/appStyles';
import TextBox from '../../../Components/textBox';
import RazorPaymentTelecaller from './razorPaymentTelecaller';
import {v4 as uuidv4} from 'uuid';

const TelecallerSubscriptionFeeScreen = props => {
  console.log('TelecallerSubscriptionFeeScreen Props ', props);
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;

  const [isLoading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const razorpayRef = useRef();
  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());

  const [loadingPacks, setLoadingPacks] = useState(false);
  const [packs, setPacks] = useState([]);

  const onGetPacks = () => {
    setLoadingPacks(true);
    telecallerSubscriptionFee(phone, mpin)
      .then(data => {
        if (data.status === true) {
          console.log('packs value is ', data.responseData);
          setPacks(data.responseData);
          setAmount(data.responseData?.subscription_fee);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingPacks(false);
      });
  };

  useEffect(() => {
    onGetPacks();
  }, []);

  const onAddFund = amount => {
    setLoading(true);
    setError(false);
    setErrorMsg('');

    if (amount === '') {
      setLoading(false);
      setError(true);
      setErrorMsg('Enter Amount !');
      return;
    }
    if (amount === 0) {
      zeropayTelecallerSubscription(phone, mpin)
        .then(res => {
          if (res.status && res.responseData) {
            onPaymentSuccess(res);
            Toast.show({
              type: 'success',
              text1: res.message,
            });
          } else {
            onPaymentFailed(res);
            Toast.show({
              type: 'error',
              text1: res.message,
            });
          }
        })
        .catch(error => {
          onPaymentFailed(error);
          Toast.show({
            type: 'error',
            text1: error.toString(),
          });
        });
      return;
    }
    telecallerSubscriptionPaymentInit(phone, mpin, transactionId, amount)
      .then(res => {
        console.log('Response of payment-init api is ', res);
        if (res.status && res.responseData) {
          console.log(
            'realestateSubscriptionPaymentInit Api responce',
            res.responseData.trans_id,
          );

          setTransactionId(res.responseData.trans_id);
          setTimeout(() => {
            startPayment();
          }, 200);
        } else {
          onError(res.message);
        }
      })
      .catch(error => {
        console.log('error razorpay', {error});
        onError(error.toString());
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const startPayment = () => {
    razorpayRef.current?.startPayment();
  };

  const onError = message => {
    onRequestClose();
    Toast.show({
      type: 'error',
      text1: 'Error occured !',
      text2: message,
    });
  };

  const resetInputs = () => {
    setLoading(false);
  };

  const onPaymentSuccess = data => {
    console.log('Subscription onPaymentSuccess', data);
    // props.refetchData();
    props.navigation.goBack();
    resetInputs();
  };

  const onPaymentFailed = data => {
    console.log('Subscription onPaymentFailed', data);
    setLoading(false);
  };

  const debounce = useDebouncedCallback(packs => {
    setAmount(packs?.subscription_fee);
    onAddFund(packs?.subscription_fee);
  }, 300);

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      {loadingPacks ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          <Loader large />
        </View>
      ) : (
        <ScrollView style={{flex: 1, width: '100%'}}>
          <View
            style={{
              backgroundColor:
                packs?.id == 1
                  ? '#e67e22'
                  : packs.id == 2
                  ? '#3498db'
                  : packs.id == 3
                  ? '#2ecc71'
                  : packs.id == 4
                  ? '#9b59b6'
                  : 'red',
              // width: '100%',
              // height: 80,
              marginTop: 2,
              borderRadius: 10,
              // flexDirection: 'row',
              marginHorizontal: 10,
            }}>
            <View
              style={{
                // flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingLeft: 15,
                // flexDirection: ',
                flex: 1,
                paddingVertical: 15,
              }}>
              <TextBox
                style={{
                  textAlign: 'center',
                  fontSize: fontSizes.body1,
                  // marginBottom: 20,
                  color: colors.white,
                }}>
                SUBSCRIPTION FEE
              </TextBox>
              <TextBox
                style={{
                  textAlign: 'center',
                  fontSize: fontSizes.body1,
                  // marginBottom: 20,
                  color: colors.white,
                }}>
                One Time Fee
              </TextBox>
            </View>
            <View
              style={{
                flex: 1,
                // backgroundColor: 'red',
                padding: 20,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <View
                style={{
                  backgroundColor: colors.white,
                  // width: '80%',
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 80,
                  minWidth: 80,
                  borderRadius: 50,
                  // marginHorizontal: 15,
                  // backgroundColor: 'red',
                }}>
                <TextBox
                  bold
                  style={{
                    textAlign: 'center',
                    fontSize: fontSizes.body3,
                    color:
                      packs?.id == 1
                        ? '#e67e22'
                        : packs.id == 2
                        ? '#3498db'
                        : packs.id == 3
                        ? '#2ecc71'
                        : packs.id == 4
                        ? '#9b59b6'
                        : 'red',
                  }}>
                  ₹ {packs?.subscription_fee}
                </TextBox>
              </View>
            </View>
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                backgroundColor: colors.white,
                alignItems: 'center',

                padding: 30,
                // paddingRight: 20
              }}>
              <TouchableOpacity
                style={{
                  paddingHorizontal: 15,
                  width: undefined,
                  minWidth: 110,
                  height: undefined,
                  minHeight: 30,
                  borderWidth: 1,
                  borderColor:
                    packs?.id == 1
                      ? '#e67e22'
                      : packs.id == 2
                      ? '#3498db'
                      : packs.id == 3
                      ? '#2ecc71'
                      : packs.id == 4
                      ? '#9b59b6'
                      : 'red',
                  flex: 1,
                  justifyContent: 'center',
                }}
                onPress={() => debounce(packs)}>
                {isLoading ? (
                  <Loader />
                ) : (
                  <TextBox
                    style={{
                      textAlign: 'center',
                      fontSize: fontSizes.body2,
                      color:
                        packs?.id == 1
                          ? '#e67e22'
                          : packs.id == 2
                          ? '#3498db'
                          : packs.id == 3
                          ? '#2ecc71'
                          : packs.id == 4
                          ? '#9b59b6'
                          : 'red',
                    }}>
                    {packs?.id == 1 ? 'Join Now' : ' Pay Now'}
                  </TextBox>
                )}
              </TouchableOpacity>
            </View>
          </View>
          <RazorPaymentTelecaller
            onSuccess={onPaymentSuccess}
            onFailed={onPaymentFailed}
            transactionId={transactionId}
            amount={amount}
            ref={razorpayRef}
          />
        </ScrollView>
      )}
    </View>
  );
};

export default TelecallerSubscriptionFeeScreen;
