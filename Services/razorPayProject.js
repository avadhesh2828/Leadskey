import React, {forwardRef, useImperativeHandle} from 'react';
import RazorpayCheckout from 'react-native-razorpay';
import Toast from 'react-native-toast-message';
import {colors} from '../constants/appStyles';
import {useUserInfo} from '../contexts/userInfo';
import {
  addFundFailed,
  agentsSubsciptionPayment,
  createRazorpayOrderId,
  projectSubscriptionPayment,
} from '../api/auth';
import getAppConfig from '../config/appconfig';

const RazorPayProject = (props, ref) => {
  const {user} = useUserInfo();
  const phone = user.mobile;
  const mpin = user.mpin;
  const inv_id = user.inv_id;
  const amount = props.amount;
  const project_id = props.project_id;
  const cat_id = props?.cat_id;
  const pak_id = props?.pak_id;
  const pay_type = props?.pay_type;
  console.log('RazorPayProject props', props);

  useImperativeHandle(
    ref || props?.ref,
    () => ({
      startPayment() {
        console.log('useImperativeHandle', pak_id);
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
    console.log('RazorPayment onSuccess', {data, successData});
    props.isAgents
      ? agentsSubsciptionPayment(
          phone,
          mpin,
          successData.transaction_id,
          amount,
          pak_id,
          payment_id,
          order_id,
        )
      : projectSubscriptionPayment(
          phone,
          mpin,
          cat_id,
          successData.transaction_id,
          pak_id,
          amount,
          payment_id,
          order_id,
          project_id,
          pay_type,
        )
          .then(res => {
            if (res.status && res.responseData) {
              props.onSuccess(data);
              props.onRequestClose();
              Toast.show({
                type: 'success',
                text1: 'Payment Success',
              });
            } else {
              props.onFailed(res);
              props.onRequestClose();
              Toast.show({
                type: 'error',
                text1: res.message,
              });
            }
          })
          .catch(error => {
            props.onFailed(error);
            props.onRequestClose();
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
  //   console.log('RazorPayment createorderId', createorderId);
  //   return createorderId
  // };

  const initPayment = async () => {
    const {orderId, amount} = props;
    console.log('Before initPayment');
    const paymentRequest = await createRazorpayOrderId(props.amount);

    console.log('RazorPayment initPayment', paymentRequest);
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

    console.log('RazorPayment initPayment', {props, options});

    RazorpayCheckout.open(options)
      .then(data => {
        onSuccess(data);
      })
      .catch(error => {
        onFailed(error);
        props.onRequestClose();
        Toast.show({
          type: 'error',
          text1: error.error ? error?.error?.description : error?.description,
        });
      });
  };

  return false;
};

RazorPayProject.defaultProps = {
  onSuccess: () => {},
  onFailed: () => {},
};

export default forwardRef(RazorPayProject);
