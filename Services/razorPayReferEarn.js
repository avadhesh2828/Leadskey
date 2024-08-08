import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from 'react';
import RazorpayCheckout from 'react-native-razorpay';
import Toast from 'react-native-toast-message';
import {colors} from '../constants/appStyles';
import {useUserInfo} from '../contexts/userInfo';
import {
  addFundFailed,
  createRazorpayOrderId,
  realestateSubscriptionPayment,
  updateShareAndEarnBudget,
  updateShareAndEarnBudgetProducts,
  updateShareAndEarnBudgetProperties,
  updateShareAndEarnBudgetServices,
} from '../api/auth';
import getAppConfig from '../config/appconfig';

const RazorPayReferEarn = (props, ref) => {
  const {user} = useUserInfo();
  const phone = user.mobile;
  const mpin = user.mpin;
  const amount = props.amount;
  const project_id = props.project_id;
  const cat_id = props?.cat_id;
  const screenName = props?.screenName;
  // const [bidding, setBidding] = useState();
  // const bidAmount = props?.bidding;
  console.log('props', props);
  useImperativeHandle(
    ref,
    () => ({
      startPayment() {
        initPayment();
      },
    }),
    [props.transactionId, props.amount, props?.biddingAmount],
  );

  // useEffect(() => {
  //   setBidding(props?.biddingAmount);
  // }, [props?.biddingAmount]);

  const onSuccess = data => {
    console.log('RazorPay Success', data);
    if (props.doNotCallDefaultApis) {
      props.onSuccessPayement(data);
      return;
    }
    const successData = {
      transaction_id: props.transactionId,
      pg_transaction_id: data.razorpay_payment_id,
    };
    const payment_id = data.razorpay_payment_id;
    const order_id = data.razorpay_order_id;
    console.log('RazorPayment onSuccess', {data, successData, props});
    let body = {};
    if (screenName === 'properties') {
      body = {
        mobile: phone,
        mpin: mpin,
        amount: amount,
        rzp_paymentid: payment_id,
        rzp_orderid: order_id,
        trans_id: successData.transaction_id,
        property_id: project_id,
        cat_id: cat_id,
        // pak_id: pak_id,
        // bidding_amount: props?.biddingAmount,
      };
    } else if (screenName === 'services') {
      body = {
        mobile: phone,
        mpin: mpin,
        amount: amount,
        rzp_paymentid: payment_id,
        rzp_orderid: order_id,
        trans_id: successData.transaction_id,
        service_id: project_id,
        // cat_id: cat_id,
        // pak_id: pak_id,
        // bidding_amount: props?.biddingAmount,
      };
    } else {
      body = {
        mobile: phone,
        mpin: mpin,
        amount: amount,
        rzp_paymentid: payment_id,
        rzp_orderid: order_id,
        trans_id: successData.transaction_id,
        product_id: project_id,
        cat_id: cat_id,
        // pak_id: pak_id,
        // bidding_amount: props?.biddingAmount,
      };
    }
    console.log('bidding_amount', body, props);
    (screenName === 'properties'
      ? updateShareAndEarnBudgetProperties(body)
      : screenName === 'services'
      ? updateShareAndEarnBudgetServices(body)
      : updateShareAndEarnBudgetProducts(body)
    )
      .then(res => {
        console.log('OnSuccesPaymetn', res);
        if (res.status && res.responseData) {
          props.onSuccessPayement(data);
          // props.onRequestClose();
          Toast.show({
            type: 'success',
            text1: 'Payment Success',
          });
        } else {
          props.onFailedPayement(res);
          // props.onRequestClose();
          Toast.show({
            type: 'error',
            text1: res.message,
          });
        }
      })
      .catch(error => {
        props.onFailedPayement(error);
        // props.onRequestClose();
        Toast.show({
          type: 'error',
          text1: error.toString(),
        });
      });
  };

  const onFailed = error => {
    if (props.doNotCallDefaultApis) {
      props.onFailedPayement(error);
      return;
    }
    props.onFailedPayement(error);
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

RazorPayReferEarn.defaultProps = {
  onSuccessPayement: () => {},
  onFailedPayement: () => {},
};

export default forwardRef(RazorPayReferEarn);
