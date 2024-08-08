import React, {useEffect, useRef, useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';
import PopupView from '../popup';
import Button from '../button';
import {
  colors,
  fontSizes,
  packsColor,
  spacing,
} from '../../constants/appStyles';
import TextBox from '../textBox';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useUserInfo} from '../../contexts/userInfo';
import Loader from '../loader';
import {
  agentsSubscriptionPaymentInit,
  projectSubscriptionPaymentInit,
  realestateSubscriptionPaymentInit,
  zeropayReProject,
} from '../../api/auth';
import {v4 as uuidv4} from 'uuid';
import Toast from 'react-native-toast-message';
import {useDebouncedCallback} from 'use-debounce';
import RazorPayProject from '../../Services/razorPayProject';
import RazorPayRealEstate from '../../Services/razorPayRealEstate';

const PacksDialog = props => {
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;

  const {
    pr_id,
    isRealEstate,
    cat_id,
    onRequestClose,
    loadingPacks,
    packs,
    pay_type,
    isAgents,
  } = props;
  console.log('Props in popup ', props, isAgents, packs);

  const razorpayRef = useRef();
  const razorpayRefReal = useRef();
  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());
  // const payment_id = '';
  // const order_id = '';
  const [isLoading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0);
  const [pak_id, setPak_id] = useState(0);
  // const [cat_id, setCat_id] = useState(0);
  // const pack_id=0;
  // const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const onAddFund = (amount, pak_id) => {
    setLoading(true);
    setError(false);
    setErrorMsg('');

    if (amount === '') {
      setLoading(false);
      setError(true);
      setErrorMsg('Enter Amount !');
      return;
    }

    if (isAgents === true) {
      agentsSubscriptionPaymentInit(phone, mpin, transactionId, pak_id, amount)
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
            }, 500);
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
    } else if (isRealEstate === true) {
      if ((amount === 0) & (pay_type === 1)) {
        zeropayReProject(phone, mpin, pr_id, cat_id, pak_id)
          .then(res => {
            console.log('rezore pay', res);
            if (res.status && res.responseData) {
              onPaymentSuccess(res);
              onRequestClose();
              Toast.show({
                type: 'success',
                text1: 'Payement Successfull!!',
              });
            } else {
              onPaymentFailed(res);
              onRequestClose();
              Toast.show({
                type: 'error',
                text1: 'Payment Failed',
              });
            }
          })
          .catch(error => {
            onPaymentFailed(error);
            onRequestClose();
            Toast.show({
              type: 'error',
              text1: error.toString(),
            });
          });
      } else {
        realestateSubscriptionPaymentInit(
          phone,
          mpin,
          pr_id,
          cat_id,
          transactionId,
          pak_id,
          amount,
          pay_type,
        )
          .then(res => {
            console.log('Response of payment-init api is ', res);
            if (res.status && res.responseData) {
              console.log(
                'realestateSubscriptionPaymentInit Api responce',
                res.responseData.trans_id,
              );

              setTransactionId(res.responseData.trans_id);
              setTimeout(() => {
                startPaymentReal();
              }, 500);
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
      }
    } else if (isRealEstate === false) {
      if ((amount === 0) & (pay_type === 1)) {
        zeropayProjectPayment(phone, mpin, pr_id, cat_id, pak_id)
          .then(res => {
            if (res.status && res.responseData) {
              onPaymentSuccess(res);
              onRequestClose();
              Toast.show({
                type: 'success',
                text1: res.message,
              });
            } else {
              onPaymentFailed(res);
              onRequestClose();
              Toast.show({
                type: 'error',
                text1: res.message,
              });
            }
          })
          .catch(error => {
            onPaymentFailed(error);
            onRequestClose();
            Toast.show({
              type: 'error',
              text1: error.toString(),
            });
          });
      } else {
        projectSubscriptionPaymentInit(
          phone,
          mpin,
          pr_id,
          cat_id,
          transactionId,
          pak_id,
          amount,
          pay_type,
        )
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
              }, 500);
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
      }
    } else if (isAgents === true) {
      agentsSubscriptionPaymentInit(phone, mpin, transactionId, pak_id, amount)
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
            }, 500);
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
    }
  };

  const startPaymentReal = () => {
    setLoading(true);
    razorpayRefReal.current?.startPayment();
  };

  const startPayment = () => {
    setLoading(true);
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
    props.navigation.goBack();
    props.onConfirm();
    resetInputs();
  };

  const onPaymentFailed = data => {
    console.log('Subscription onPaymentFailed', data);
    props.onConfirm();
    setLoading(false);
  };

  // const debounce = useDebouncedCallback(item => {
  //   setAmount(item?.subscription_fee);
  //   setPak_id(item?.id);

  //   onAddFund(item?.subscription_fee, item?.id);
  // }, 300);
  console.log('debounce item ', pak_id);

  return (
    <PopupView
      // onRequestClose={props.onRequestClose}
      visible={props.visible}
      cardStyle={styles.cardStyle}>
      <View style={{padding: 10, backgroundColor: colors.background}}>
        {loadingPacks ? (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Loader large />
          </View>
        ) : (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <TextBox
              style={{
                textAlign: 'center',
                fontSize: fontSizes.body1,
                marginBottom: 20,
                color: colors.white,
              }}
              type="body1">
              {packs.length ? `${props.title}` : 'Packages not available !'}
            </TextBox>

            {packs.map((item, index) => (
              <>
                <View
                  style={{
                    backgroundColor: Number(item?.id)
                      ? packsColor[Number(item?.id)]
                      : 'red',

                    marginTop: 2,
                    borderRadius: 10,
                    flexDirection: 'row',
                  }}>
                  <View
                    style={{
                      // flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      paddingLeft: 15,
                      flexDirection: 'column',
                      flex: 1,
                      paddingVertical: 15,
                    }}>
                    <TextBox
                      style={{
                        textAlign: 'center',
                        fontSize: fontSizes.subtitle2,
                        // marginBottom: 20,
                        color: colors.white,
                      }}>
                      {item.package_name?.toUpperCase()}
                    </TextBox>
                    <TextBox
                      style={{
                        textAlign: 'center',
                        fontSize: fontSizes.subtitle2,
                        // marginBottom: 20,
                        color: colors.white,
                      }}>
                      {item.duration} Months
                    </TextBox>
                  </View>
                  <View
                    style={{
                      flex: 1,
                      // backgroundColor: 'red',
                      alignItems: 'flex-start',
                      padding: 10,
                    }}>
                    <View
                      style={{
                        backgroundColor: colors.white,
                        width: '80%',
                        flex: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                        // height: 50,
                        // width: 50,
                        borderRadius: 25,
                        // marginHorizontal: 15,
                      }}>
                      <TextBox
                        bold
                        style={{
                          textAlign: 'center',
                          fontSize: fontSizes.body3,
                          color: Number(item?.id)
                            ? packsColor[Number(item?.id)]
                            : 'red',
                        }}>
                        ₹{' '}
                        {(amount === 0) & (pay_type === 1)
                          ? item.subscription_fee
                          : item?.renewal_fee}
                      </TextBox>
                    </View>
                  </View>
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      backgroundColor: colors.white,
                      alignItems: 'center',

                      padding: 20,
                      // paddingRight: 20,
                    }}>
                    <TouchableOpacity
                      style={{
                        paddingHorizontal: 5,
                        width: undefined,
                        minWidth: 100,
                        borderWidth: 1,
                        borderColor: Number(item?.id)
                          ? packsColor[Number(item?.id)]
                          : 'red',
                        flex: 1,
                        justifyContent: 'center',
                      }}
                      // onPress={() => debounce(item)}
                      onPress={() => {
                        setAmount(
                          (amount === 0) & (pay_type === 1)
                            ? item.subscription_fee
                            : item?.renewal_fee,
                        );
                        setPak_id(item?.id);

                        onAddFund(
                          (amount === 0) & (pay_type === 1)
                            ? item.subscription_fee
                            : item?.renewal_fee,
                          item?.id,
                        );
                      }}>
                      <TextBox
                        style={{
                          textAlign: 'center',
                          fontSize: fontSizes.caption,
                          color: Number(item?.id)
                            ? packsColor[Number(item?.id)]
                            : 'red',
                        }}>
                        Pay Now
                      </TextBox>
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            ))}
          </View>
        )}

        <View
          style={
            props.hideCancel
              ? {...styles.buttons, justifyContent: 'center'}
              : styles.buttons
          }>
          {!props.hideCancel ? (
            <Button
              onPress={props.onCancel || props.onRequestClose}
              textStyle={{color: colors.primaryLight}}
              style={{...styles.button, ...styles.cancelButton}}>
              {props.cancelText}
            </Button>
          ) : null}
          <Button
            disabled={props.loading}
            loading={props.loading}
            onPress={props.onConfirm}
            gradientStyle={{
              paddingHorizontal: 15,
              width: undefined,
              minWidth: 110,
            }}
            style={
              props.hideCancel
                ? {...styles.button, marginHorizontal: '15%'}
                : styles.button
            }>
            {props.confirmText}
          </Button>
        </View>
      </View>
      <RazorPayProject
        onSuccess={onPaymentSuccess}
        onFailed={onPaymentFailed}
        transactionId={transactionId}
        amount={amount}
        project_id={pr_id}
        cat_id={cat_id}
        pak_id={pak_id}
        pay_type={pay_type}
        ref={razorpayRef}
        onRequestClose={onRequestClose}
        isAgents={isAgents}
      />
      <RazorPayRealEstate
        onSuccess={onPaymentSuccess}
        onFailed={onPaymentFailed}
        transactionId={transactionId}
        amount={amount}
        project_id={pr_id}
        cat_id={cat_id}
        pak_id={pak_id}
        pay_type={pay_type}
        ref={razorpayRefReal}
        onRequestClose={onRequestClose}
        isAgents={isAgents}
      />
    </PopupView>
  );
};

PacksDialog.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: true,
  showIcon: false,
};

PacksDialog.propTypes = {
  cancelText: PropTypes.string,
  confirmText: PropTypes.string,
  onRequestClose: PropTypes.func,
  onConfirm: PropTypes.func,
  onCancel: PropTypes.func,
  loading: PropTypes.bool,
  title: PropTypes.string,
  hideCancel: PropTypes.bool,
  showIcon: PropTypes.bool,
};

export default PacksDialog;
