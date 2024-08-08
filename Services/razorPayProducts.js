import React, {forwardRef, useImperativeHandle} from 'react';
import RazorpayCheckout from 'react-native-razorpay';
import Toast from 'react-native-toast-message';

import config from '../config/appconfig';

import {createRazorpayOrderId} from '../api/auth';
import {updateProductsPayment} from '../api/products';
import {colors} from '../constants/appStyles';

const RazorPayProducts = (props, ref) => {
  const {
    id,
    name,
    mobile,
    transactionId,
    amount,
    mpin,
    doNotCallDefaultApis,
    onSuccessCallback,
    pack_id,
    onFailedPayment,
    onSuccessPayment,
    onRequestClose,
    payType,
    categoryId,
  } = props;
  console.log('props', props);

  useImperativeHandle(
    ref,
    () => ({
      startPayment() {
        initPayment();
      },
    }),
    [transactionId, amount],
  );

  const onError = message => {
    Toast.show({
      type: 'error',
      text1: message,
    });
  };

  const onSuccess = data => {
    console.log('RazorPay Success', data);
    if (doNotCallDefaultApis) {
      onSuccessCallback(data);
      return;
    }
    const successData = {
      transaction_id: transactionId,
      pg_transaction_id: data.razorpay_payment_id,
    };
    const payment_id = data.razorpay_payment_id;
    const order_id = data.razorpay_order_id;
    console.log('RazorPayment onSuccess', {data, successData});
    updateProductsPayment({
      mobile: mobile,
      mpin: mpin,
      product_id: id,
      cat_id: categoryId,
      trans_id: transactionId,
      amount: amount,
      rzp_paymentid: payment_id,
      rzp_orderid: order_id,
      amount: amount,
      pack_id: pack_id,
      pay_type: payType,
    })
      .then(res => {
        if (res?.data?.status) {
          onRequestClose();
          onSuccessPayment();
          Toast.show({
            type: 'success',
            text1: 'Payment Success',
          });
        } else {
          onFailed(res?.data?.message);
          onRequestClose();
          Toast.show({
            type: 'error',
            text1: res.message,
          });
        }
      })
      .catch(error => {
        console.log('onFailed', error);
        onFailed(error);
        onRequestClose();
        Toast.show({
          type: 'error',
          text1: error.toString(),
        });
      });
  };

  const onFailed = error => {
    if (doNotCallDefaultApis) {
      onFailed(error);
      return;
    }
    // onFailedPayment(error);
    // const failedData = {
    //   transaction_id: transactionId,
    // };
    // addFundFailed(failedData);
  };

  // const createOrderId = async () => {
  //   const createorderId = await createRazorpayOrderId(amount)
  //   console.log('RazorPayment createorderId', createorderId);
  //   return createorderId
  // };

  const initPayment = async () => {
    console.log('Before initPayment');
    const paymentRequest = await createRazorpayOrderId(amount);

    console.log('RazorPayment initPayment', paymentRequest);
    if (!paymentRequest) {
      return;
    }

    const options = {
      key: config().razorPayApiKey,
      name: config().razorPayName,
      order_id: paymentRequest.id,
      amount: paymentRequest.amount,
      currency: paymentRequest.currency,
      prefill: {
        name: name,
        contact: +91 + mobile,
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
        onRequestClose();
        Toast.show({
          type: 'error',
          text1: error.error ? error?.error?.description : error?.description,
        });
      });
  };

  return false;
};

RazorPayProducts.defaultProps = {
  onSuccess: () => {},
  onFailed: () => {},
};

export default forwardRef(RazorPayProducts);
