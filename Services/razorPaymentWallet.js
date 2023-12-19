import React, {forwardRef, useImperativeHandle} from 'react';
import RazorpayCheckout from 'react-native-razorpay';
import Toast from 'react-native-toast-message';
import {colors} from '../constants/appStyles';
import {useUserInfo} from '../contexts/userInfo';
import {
  addFundFailed,
  addFundSuccess,
  createRazorpayOrderId,
} from '../api/auth';
import getAppConfig from '../config/appconfig';

// Razor pay for add wallet Balance

const RazorPaymentWallet = (props, ref) => {
  const {user} = useUserInfo();
  const phone = user.mobile;
  const mpin = user.mpin;
  const inv_id = user.inv_id;
  const amount = props.amount;
  console.log('props', props);
  useImperativeHandle(
    ref,
    () => ({
      startPayment() {
        initPayment();
      },
    }),
    [props.transactionId, props.amount],
  );

  const onError = message => {
    Toast.show({
      type: 'error',
      text1: message,
    });
  };

  const onSuccess = data => {
    console.log('RazorPay Success', data);
    if (props.doNotCallDefaultApis) {
      props.onSuccess(data);
      return;
    }
    const successData = {
      transaction_id: props.transactionId,
      pg_transaction_id: data.razorpay_payment_id,
    };
    const payment_id = data.razorpay_payment_id;
    const order_id = data.razorpay_order_id;
    console.log('RazorPaymentWallet onSuccess', {data, successData});
    addFundSuccess(
      phone,
      mpin,
      inv_id,
      amount,
      payment_id,
      order_id,
      successData.transaction_id,
    )
      .then(res => {
        if (res.status && res.responseData) {
          props.onSuccess(data);
          Toast.show({
            type: 'success',
            text1: 'Payment Success',
          });
        } else {
          props.onFailed(res);
          Toast.show({
            type: 'error',
            text1: res.message,
          });
        }
      })
      .catch(error => {
        props.onFailed(error);
        Toast.show({
          type: 'error',
          text1: error.toString(),
        });
      });
  };

  const onFailed = error => {
    if (props.doNotCallDefaultApis) {
      props.onFailed(error);
      return;
    }
    props.onFailed(error);
    const failedData = {
      transaction_id: props.transactionId,
    };
    addFundFailed(failedData);
  };

  // const createOrderId = async () => {
  //   const createorderId = await createRazorpayOrderId(props.amount)
  //   console.log('RazorPaymentWallet createorderId', createorderId);
  //   return createorderId
  // };

  const initPayment = async () => {
    const {orderId, amount} = props;
    const paymentRequest = await createRazorpayOrderId(props.amount);

    console.log('RazorPaymentWallet initPayment', paymentRequest);
    if (!paymentRequest) {
      return;
    }

    const options = {
      key: getAppConfig().razorPayApiKey,
      name: getAppConfig().razorPayName,
      order_id: paymentRequest.id,
      amount: paymentRequest.amount,
      currency: paymentRequest.currency,
      prefill: {
        name: user.name,
        contact: +91 + user.mobile,
        // email: user.lb_vendor_email,
      },
      theme: {
        color: colors.primary,
      },
    };

    console.log('RazorPaymentWallet initPayment', {props, options});

    RazorpayCheckout.open(options)
      .then(data => {
        console.log('axios interceptor Razor pay try ', data);
        onSuccess(data);
      })
      .catch(error => {
        console.log('axios interceptor Razor pay catch ', error);
        onFailed(error);
        Toast.show({
          type: 'error',
          text1: error.error ? error?.error?.description : error?.description,
        });
      });
  };

  return false;
};

RazorPaymentWallet.defaultProps = {
  onSuccess: () => {},
  onFailed: () => {},
};

export default forwardRef(RazorPaymentWallet);
