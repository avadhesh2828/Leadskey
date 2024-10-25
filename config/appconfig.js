const NODE_ENV = 'prod'; // ENV=prod || dev
const getAppConfig = () => {
  if (NODE_ENV === 'dev') {
    return {
      // https://myleadskey.com
      // https://traoinvestor.com
      siteBaseUrl: 'https://dev.myleadskey.com',
      apiBaseUrl: 'https://mart.trao.in/api',
      razorPayApiKey: 'rzp_test_Uzrbg5RnWLC045',
      razorPayKeySecret: 'fXU0PqwLdD2FX935HAfZM2NM',
      razorPayBaseUrl: 'https://api.razorpay.com/v1',
      razorPayName: 'Leads Key',
      codePushKey: '4obPis0AtrNtgvRaaUht1tfPbEf_JG6KTosP7',
      juspayClientId: 'varini',
      juspayMerchantId: 'varini',
    };
  }

  return {
    siteBaseUrl: 'https://myleadskey.com',
    apiBaseUrl: 'https://mart.trao.in/api',
    // razorPayApiKey: 'rzp_live_zKo2xZuqxRVwBM',
    // razorPayKeySecret: 'Djs39M4H1I9jk9Jz8tdtgxpC',
    razorPayApiKey: 'rzp_test_Uzrbg5RnWLC045',
    razorPayKeySecret: 'fXU0PqwLdD2FX935HAfZM2NM',
    razorPayBaseUrl: 'https://api.razorpay.com/v1',
    razorPayName: 'Leads Key',
    codePushKey: 'zZXbq-UB2WP1i1uBMDuEgwZjgHTPQ8U0EpWMd',
    juspayClientId: 'varini',
    juspayMerchantId: 'varini',
  };
};

export default getAppConfig;
