import {forwardRef, useImperativeHandle} from 'react';
import RazorpayCheckout from 'react-native-razorpay';
import Toast from 'react-native-toast-message';

import {
  buySubscriptionAgent,
  createRazorpayOrderId,
  agentsSubsciptionPayment,
} from '../api/auth';
import getAppConfig from '../config/appconfig';
import {colors} from '../constants/appStyles';

const RazorPayAgents = (props, ref) => {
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
  console.log('RazorPayAgents', props);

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

    agentsSubsciptionPayment(
      mobile,
      mpin,
      successData.transaction_id,
      amount,
      pack_id,
      payment_id,
      order_id,
      payType,
    )
      .then(res => {
        console.log('agentsSubsciptionPayment', res);
        if (res?.status) {
          onRequestClose();
          onSuccessPayment();
          Toast.show({
            type: 'success',
            text1: res?.message,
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

  const zeroPaySubscription = async () => {
    try {
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      console.log('buySubscriptionAgent', {
        mobile: mobile,
        mpin: mpin,
        user_id: id,
        pack_id: 1,
      });
      let res = await buySubscriptionAgent({
        mobile: mobile,
        mpin: mpin,
        user_id: id,
        pack_id: pack_id,
      });

      onRequestClose();
      onSuccessPayment();
      Toast.show({
        type: 'success',
        text1: 'Payment Success',
      });

      console.log('User Data', res);
    } catch (exception) {
      console.log('zeroPaySubscription', exception);
      onRequestClose();
      Toast.show({
        type: 'error',
        text1: res.message,
      });
    } // Implement your login logic here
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
      key: getAppConfig().razorPayApiKey,
      name: getAppConfig().razorPayName,
      order_id: paymentRequest.id,
      amount: paymentRequest.amount,
      currency: paymentRequest.currency,
      prefill: {
        name: name,
        contact: +91 + mobile,
        // email: user.lb_vendor_email,
      },
      theme: {
        color: colors.background,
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

RazorPayAgents.defaultProps = {
  onSuccess: () => {},
  onFailed: () => {},
};

export default forwardRef(RazorPayAgents);
