const NODE_ENV = 'prod'; // ENV=prod || dev
const getAppConfig = () => {
  if (NODE_ENV === 'dev') {
    return {
      // https://myleadskey.com
      // https://traoinvestor.com
      siteBaseUrl: 'https://dev.myleadskey.com',
      apiBaseUrl: 'https://mart.trao.in/api',
      razorPayApiKey: 'rzp_test_22lEUHDvh5Ei7J',
      razorPayKeySecret: 'CMYgCl2OZ3mp51tECVNZyX4v',
      razorPayBaseUrl: 'https://api.razorpay.com/v1',
      razorPayName: 'Leads Key',
    };
  }

  return {
    siteBaseUrl: 'https://myleadskey.com',
    apiBaseUrl: 'https://mart.trao.in/api',
    // razorPayApiKey: 'rzp_live_zKo2xZuqxRVwBM',
    // razorPayKeySecret: 'Djs39M4H1I9jk9Jz8tdtgxpC',
    // razorPayBaseUrl: 'https://api.razorpay.com/v1',
    razorPayApiKey: 'rzp_test_22lEUHDvh5Ei7J',
    razorPayKeySecret: 'CMYgCl2OZ3mp51tECVNZyX4v',
    razorPayBaseUrl: 'https://api.razorpay.com/v1',
    razorPayName: 'Leads Key',
  };
};

export default getAppConfig;
