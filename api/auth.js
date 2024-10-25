import axios from './AxiosService';
import getAppConfig from '../config/appconfig';

// Registration API's

// Login  API's
export const processLoginMPIN = async (phone, mpin) => {
  const body = {
    phone: phone,
    mpin: mpin,
  };
  const result = await axios.post(
    `/api/v1/start?mobile=${phone}&mpin=${mpin}`,
    body,
  );
  console.log(result);
  return result;
};

export const registerAccount = async (mobile, name, mpin, fcmToken) => {
  const body = {
    name: name,
    mobile: mobile,
    // otp: otp,
    // password: password,
    // cpassword: confirmPassword,
    mpin: mpin,
    // cmpin: confirm_mpin,
    device_id: fcmToken,
  };

  console.log('body', body);
  const result = await axios.post(`/api/v1/member-signup`, body);
  console.log('result', result);
  return result.data;
};

export const setLogout = () => {
  return axios.post(`/api/v1/logout`);
};

// Profile related API's

export const updatePersonalDetails = async (
  phone,
  mpin,
  name,
  email,
  fatherName,
  address,
) => {
  const body = {
    phone: phone,
    mpin: mpin,
    inv_name: name,
    email: email,
    father_name: fatherName,
    address: address,
  };
  const result = await axios.post(
    `/api/v1/update-personal-details?mobile=${phone}&mpin=${mpin}&inv_name=${name}&email=${email}&father_name=${fatherName}&address=${address}`,
    body,
  );
  console.log(result.data);
  return result.data;
};
export const getPersonalDetails = async (phone, mpin) => {
  const body = {
    phone: phone,
    mpin: mpin,
  };
  const result = await axios.post(
    `/api/v1/edit-personal-details?mobile=${phone}&mpin=${mpin}`,
    body,
  );
  console.log(result.data);
  return result.data;
};

// Bank Related API's

export const getBankDetails = async (phone, mpin) => {
  const body = {
    phone: phone,
    mpin: mpin,
  };
  const result = await axios.post(
    `/api/v1/edit-bank-details?mobile=${phone}&mpin=${mpin}`,
    body,
  );
  console.log(result.data);
  return result.data;
};
export const updateBankDetails = async (
  phone,
  mpin,
  bank_ac_no,
  ifsc,
  bank_name,
  branch_name,
  bank_city,
  bank_state,
) => {
  const body = {
    phone: phone,
    mpin: mpin,
    bank_ac_no: bank_ac_no,
    ifsc: ifsc,
    bank_name: bank_name,
    branch_name: branch_name,
    bank_city: bank_city,
    bank_state: bank_state,
  };
  const result = await axios.post(
    `/api/v1/update-bank-details?mobile=${phone}&mpin=${mpin}&bank_ac_no=${bank_ac_no}&ifsc=${ifsc}&bank_name=${bank_name}&branch_name=${branch_name}&bank_city=${bank_city}&bank_state=${bank_state}`,
    body,
  );
  console.log(result.data);
  return result.data;
};

// ID-Proof Releated API's

export const getIdDetails = async (phone, mpin) => {
  const body = {
    phone: phone,
    mpin: mpin,
  };
  const result = await axios
    .post(`/api/v1/edit-id-proofs?mobile=${phone}&mpin=${mpin}`, body, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .catch(error => console.log('updateIdProofs error is ', error));
  console.log(result);
  return result.data;
};

export const updateIDProofs = async body => {
  const result = await axios
    .post(`/api/v1/update-id-proofs`, body, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .catch(error => console.log('updateIdProofs error is ', error));
  console.log(result);
  return result;
};

// Telecaller API's
// I am a Telecaller

export const telecallerProfileStore = async (
  phone,
  mpin,
  name,
  dob,
  qualification,
  experience,
  languages,
  imageData,
) => {
  const result = await axios
    .post(
      `/api/v1/telecaller-profile-store?mobile=${phone}&mpin=${mpin}&nick_name=${name}&dob=${dob}&qualification=${qualification}&experience=${experience}&languages[]=${languages}`,
      imageData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    )
    .catch(error => console.log('telecaller-profile-store error is ', error));
  console.log(result);
  return result;
};

export const updateTelecallerProfile = async (
  phone,
  mpin,
  name,
  dob,
  qualification,
  experience,
  languages,
  id,
  imageData,
) => {
  const result = await axios
    .post(
      `/api/v1/
      ?mobile=${phone}&mpin=${mpin}&nick_name=${name}&dob=${dob}&qualification=${qualification}&experience=${experience}&languages[]=${languages}&tc_profile_id=${id}`,
      imageData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    )
    .catch(error => console.log('telecaller-profile-store error is ', error));
  console.log(result);
  return result;
};

export const getTelecallerProfile = async (phone, mpin, id) => {
  const body = {
    phone: phone,
    mpin: mpin,
    id: id,
  };
  const result = await axios
    .post(
      `/api/v1/get-telecaller-profile?mobile=${phone}&mpin=${mpin}&user_id=${id}`,
      body,
    )
    .catch(error => console.log('get-telecaller-profile error is ', error));
  console.log(result.data);
  return result.data;
};

// Telecaller subscription fee Related API's

export const telecallerSubscriptionFee = async (phone, mpin) => {
  const body = {
    phone: phone,
    mpin: mpin,
  };
  const result = await axios
    .post(
      `/api/v1/telecaller-subscription-fee?mobile=${phone}&mpin=${mpin}`,
      body,
    )
    .catch(error =>
      console.log('telecaller-subscription-fee error is ', error),
    );
  console.log(result.data);
  return result.data;
};

export const zeropayTelecallerSubscription = async (phone, mpin) => {
  const body = {
    phone: phone,
    mpin: mpin,
  };
  const result = await axios
    .post(
      `/api/v1/zeropay-telecaller-subscription?mobile=${phone}&mpin=${mpin}`,
      body,
    )
    .catch(error =>
      console.log('zeropay-telecaller-subscription error is ', error),
    );
  console.log(result.data);
  return result.data;
};

export const telecallerSubscriptionPaymentInit = async (
  phone,
  mpin,

  trans_id,
  amount,
) => {
  const body = {
    phone: phone,
    mpin: mpin,
    trans_id: trans_id,
    amount: amount,
  };
  const result = await axios
    .post(
      `/api/v1/telecaller-subscription-payment-init?mobile=${phone}&mpin=${mpin}&trans_id=${trans_id}&amount=${amount}`,
      body,
    )
    .catch(error =>
      console.log('telecaller-subscription-payment-init error is ', error),
    );
  console.log(result.data);
  return result.data;
};

export const telecallerSubscriptionPayment = async (
  phone,
  mpin,
  amount,
  payment_id,
  order_id,
  transaction_id,
) => {
  const body = {
    phone: phone,
    mpin: mpin,
    amount: amount,
    payment_id: payment_id,
    order_id: order_id,
    trans_id: transaction_id,
  };
  return axios
    .post(
      `/api/v1/telecaller-subscription-payment?mobile=${phone}&mpin=${mpin}&trans_id=${transaction_id}&amount=${amount}&rzp_paymentid=${payment_id}&rzp_orderid=${order_id}`,
      body,
    )
    .then(res => {
      return res.data;
    });
};

// Packs related API,s
export const getReSubscriptionPacks = async (
  phone,
  mpin,
  pr_id,
  cat_id,
  pay_type,
) => {
  const body = {
    phone: phone,
    mpin: mpin,
    pr_id: pr_id,
    cat_id: cat_id,
  };
  const result = await axios
    .post(
      `/api/v1/get-re-subscription-packs?mobile=${phone}&mpin=${mpin}&pr_id=${pr_id}&cat_id=${cat_id}&pay_type=${pay_type}`,
      body,
    )
    .catch(error => console.log('get-re-subscription-packs error is ', error));
  console.log(result.data);
  return result.data;
};

export const zeropayReProject = async (phone, mpin, pr_id, cat_id, pack_id) => {
  const body = {
    phone: phone,
    mpin: mpin,
    pr_id: pr_id,
    cat_id: cat_id,
    pack_id: pack_id,
  };
  const result = await axios
    .post(
      `/api/v1/zeropay-re-project?mobile=${phone}&mpin=${mpin}&project_id=${pr_id}&cat_id=${cat_id}&pack_id=${pack_id}`,
      body,
    )
    .catch(error => console.log('zeropay-re-project error is ', error));
  console.log(result);
  return result;
};
export const zeropayProjectPayment = async (
  phone,
  mpin,
  pr_id,
  cat_id,
  pack_id,
) => {
  const body = {
    phone: phone,
    mpin: mpin,
    pr_id: pr_id,
    cat_id: cat_id,
    pack_id: pack_id,
  };
  const result = await axios
    .post(
      `/api/v1/zeropay-project-payment?mobile=${phone}&mpin=${mpin}&project_id=${pr_id}&cat_id=${cat_id}&pack_id=${pack_id}`,
      body,
    )
    .catch(error => console.log('zeropay-project-payment error is ', error));
  console.log(result.data);
  return result.data;
};

export const realestateSubscriptionPaymentInit = async (
  phone,
  mpin,
  pr_id,
  cat_id,
  trans_id,
  pack_id,
  amount,
  pay_type,
) => {
  const body = {
    phone: phone,
    mpin: mpin,
    pr_id: pr_id,
    cat_id: cat_id,
    trans_id: trans_id,
    pack_id: pack_id,
    amount: amount,
  };
  const result = await axios
    .post(
      `/api/v1/realestate-subscription-payment-init?mobile=${phone}&mpin=${mpin}&pr_id=${pr_id}&cat_id=${cat_id}&trans_id=${trans_id}&pak_id=${pack_id}&amount=${amount}&pay_type=${pay_type}`,
      body,
    )
    .catch(error =>
      console.log('realestate-subscription-payment-init error is ', error),
    );
  console.log(result.data);
  return result.data;
};

export const realestateSubscriptionPayment = async (
  phone,
  mpin,
  inv_id,
  amount,
  payment_id,
  order_id,
  transaction_id,
  project_id,
  cat_id,
  pak_id,
  pay_type,
) => {
  const body = {
    phone: phone,
    mpin: mpin,
    inv_id: inv_id,
    amount: amount,
    payment_id: payment_id,
    order_id: order_id,
    trans_id: transaction_id,
    project_id: project_id,
    cat_id: cat_id,
    pak_id: pak_id,
  };
  return axios
    .post(
      `/api/v1/realestate-subscription-payment?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&cat_id=${cat_id}&trans_id=${transaction_id}&pak_id=${pak_id}&amount=${amount}&rzp_paymentid=${payment_id}&rzp_orderid=${order_id}&pay_type=${pay_type}`,
      body,
    )
    .then(res => {
      return res.data;
    });
};

export const forgetMPIN = async phone => {
  const body = {
    phone: phone,
  };
  const result = await axios.post(`/api/v1/forgot-mpin?mobile=${phone}`, body);
  console.log(result.data);
  return result.data;
};

export const forgetVerifyMPIN = async (phone, otp) => {
  const body = {
    phone: phone,
    otp: otp,
  };
  const result = await axios.post(
    `/api/v1/verify-forgot-mpin?mobile=${phone}&otp=${otp}`,
    body,
  );
  console.log(result.data);
  return result.data;
};

export const forgetSetMPIN = async (phone, otp, mpin, cmpin) => {
  const body = {
    phone: phone,
    otp: otp,
    mpin: mpin,
    cmpin: cmpin,
  };
  const result = await axios.post(
    `/api/v1/update-forgot-mpin?mobile=${phone}&otp=${otp}&mpin=${mpin}&cmpin=${cmpin}`,
    body,
  );
  console.log(result.data);
  return result.data;
};

export const forgetPassword = async phone => {
  const body = {
    phone: phone,
  };
  const result = await axios.post(
    `/api/v1/forgot-password?mobile=${phone}`,
    body,
  );
  console.log(result.data);
  return result.data;
};

export const forgetVerifyPassword = async (phone, otp) => {
  const body = {
    phone: phone,
    otp: otp,
  };
  const result = await axios.post(
    `/api/v1/verify-forgot-password?mobile=${phone}&otp=${otp}`,
    body,
  );
  console.log(result.data);
  return result.data;
};

export const forgetSetPassword = async (phone, password, cpassword) => {
  const body = {
    phone: phone,
    password: password,
    cpassword: cpassword,
  };
  const result = await axios.post(
    `/api/v1/update-forgot-password?mobile=${phone}&password=${password}&cpassword=${cpassword}`,
    body,
  );
  console.log(result.data);
  return result.data;
};

// My Posted Project razorPay API

// Wallet
export const getTransactionIdWallet = async (
  phone,
  mpin,
  inv_id,
  amount,
  transactionId,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    inv_id: inv_id,
    amount: amount,
    trans_id: transactionId,
  };
  return axios
    .post(
      `/api/v1/payment-init?mobile=${phone}&mpin=${mpin}&inv_id=${inv_id}&amount=${amount}&trans_id=${transactionId}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getWithdrawFundDetails = async (phone, mpin, inv_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    inv_id: inv_id,
  };
  return axios
    .post(
      `/api/v1/withdraw-funds?mobile=${phone}&mpin=${mpin}&inv_id=${inv_id}`,
      body,
    )
    .then(res => {
      return res.data;
    });
};

export const getWithdrawFund = async (phone, mpin, inv_id, amount) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    inv_id: inv_id,
    amount: amount,
  };
  return axios
    .post(
      `/api/v1/withdraw-funds-request?mobile=${phone}&mpin=${mpin}&inv_id=${inv_id}&amount=${amount}`,
      body,
    )
    .then(res => {
      return res.data;
    });
};

export const walletBalance = async (phone, mpin) => {
  const body = {
    phone: phone,
    mpin: mpin,
  };
  return axios
    .post(`/api/v1/get-wallet-balance?mobile=${phone}&mpin=${mpin}`, body)
    .then(res => {
      return res.data;
    });
};

export const walletHistory = async (phone, mpin, inv_id) => {
  return axios
    .post(`/api/v1/show-wallet?mobile=${phone}&mpin=${mpin}&inv_id=${inv_id}`)
    .then(res => {
      return res.data;
    });
};

export const addFundSuccess = async (
  phone,
  mpin,
  inv_id,
  amount,
  payment_id,
  order_id,
  transaction_id,
) => {
  const body = {
    phone: phone,
    mpin: mpin,
    inv_id: inv_id,
    amount: amount,
    payment_id: payment_id,
    order_id: order_id,
    trans_id: transaction_id,
  };
  return axios
    .post(
      `/api/v1/add-funds?mobile=${phone}&mpin=${mpin}&inv_id=${inv_id}&amount=${amount}&payment_id=${payment_id}&order_id=${order_id}&message=added through api&trans_id=${transaction_id}`,
      body,
    )
    .then(res => {
      return res.data;
    });
};

export const addFundFailed = async data => {
  return axios.post(`/add_fund_failed`, data).then(res => {
    return res.data;
  });
};

export const projectsList = async (phone, mpin) => {
  return axios
    .post(`/api/v1/get-projects?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const realEstateList = async (phone, mpin) => {
  return axios.get(`/api/v1/get-realestate-projects`).then(res => {
    return res.data;
  });
};
export const realEstateDetails = async project_id => {
  return axios
    .post(`/api/v1/get-realestate-project-detials?prid=${project_id}`)
    .then(res => {
      return res.data;
    });
};

export const realEstateServicesList = async (phone, mpin) => {
  return axios
    .post(`/api/v1/show-all-services`, {mobile: phone, mpin: mpin})
    .then(res => {
      return res.data;
    });
};
export const realEstateServicesDetails = async body => {
  return axios.post(`/api/v1/show-service-details`, body).then(res => {
    return res.data;
  });
};

export const callBackRequests = async (
  project_id,
  publisher_id,
  requested_cust_id,
  callback_msg,
) => {
  return axios
    .post(
      `/api/v1/call-back-request?callback_prid=${project_id}&publisher_id=${publisher_id}&requested_cust_id=${requested_cust_id}&callback_msg=${callback_msg}`,
    )
    .then(res => {
      return res.data;
    });
};

export const siteVisitRequest = async (
  project_id,
  publisher_id,
  requested_cust_id,
  location,
  trip_time,
  trip_date,
) => {
  return axios
    .post(
      `/api/v1/site-visit-request?sitevisit_prid=${project_id}&publisher_id=${publisher_id}&requested_cust_id=${requested_cust_id}&location=${location}&trip_time=${trip_time}&trip_date=${trip_date}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getOpenlandsPrice = async project_id => {
  return axios
    .post(`/api/v1/get-openlands-price?project_id=${project_id}`)
    .then(res => {
      return res.data;
    });
};

export const getVillaPrice = async project_id => {
  return axios
    .post(`/api/v1/get-villa-price?project_id=${project_id}`)
    .then(res => {
      return res.data;
    });
};

export const getPlotPrice = async project_id => {
  return axios
    .post(`/api/v1/get-plot-price?project_id=${project_id}`)
    .then(res => {
      return res.data;
    });
};

export const getFlatPrice = async project_id => {
  return axios
    .post(`/api/v1/get-flat-price?project_id=${project_id}`)
    .then(res => {
      return res.data;
    });
};

export const myCallbackRequests = async (phone, mpin) => {
  return axios
    .post(`/api/v1/my-callback-requests?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const mySitevisitRequests = async (phone, mpin) => {
  return axios
    .post(`/api/v1/my-sitevisit-requests?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const myRealestateProjects = async (phone, mpin) => {
  return axios
    .post(`/api/v1/my-realestate-projects?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const getInvestmentEarings = async (phone, mpin) => {
  return axios
    .post(`/api/v1/get-investment-earings?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const getTelecallEarings = async (phone, mpin) => {
  return axios
    .post(
      `/api/v1/get-telecaller-walletbalance-earnings?mobile=${phone}&mpin=${mpin}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getPublisherEarings = async (phone, mpin) => {
  return axios
    .post(`/api/v1/get-publisher-balances?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const getPopularProjects = async (phone, mpin) => {
  return axios
    .post(`/api/v1/get-popular-projects?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const addInvestment = async (phone, mpin, project_id) => {
  return axios
    .post(
      `/api/v1/add-investment?mobile=${phone}&mpin=${mpin}&project_id=${project_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const saveInvestment = async (phone, mpin, project_id, amount) => {
  return axios
    .post(
      `/api/v1/save-investment?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&amount=${amount}`,
    )
    .then(res => {
      return res.data;
    });
};

export const investHistory = async (phone, mpin) => {
  return axios
    .post(`/api/v1/investment-history?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const buyProjectRequest = async (phone, mpin, project_id) => {
  return axios
    .post(
      `/api/v1/buy-project-request?mobile=${phone}&mpin=${mpin}&project_id=${project_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const addBid = async (phone, mpin, project_id) => {
  return axios
    .post(
      `/api/v1/add-bids?mobile=${phone}&mpin=${mpin}&project_id=${project_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const storeBid = async (phone, mpin, project_id, amount) => {
  return axios
    .post(
      `/api/v1/store-bid?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&amount=${amount}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getProject = async (phone, mpin, project_id) => {
  return axios
    .post(
      `/api/v1/get-project?mobile=${phone}&mpin=${mpin}&pr_id=${project_id}`,
    )
    .then(res => {
      return res.data;
    });
};
export const getProjectInvPer = async (phone, mpin, project_id) => {
  return axios
    .post(
      `/api/v1/get-investment-perc?mobile=${phone}&mpin=${mpin}&pr_id=${project_id}`,
    )
    .then(res => {
      return res.data;
    });
};
export const getCategories = async (phone, mpin) => {
  return axios
    .post(`/api/v1/get-catergories?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const getProjectCategories = async (phone, mpin, cat_id) => {
  return axios
    .post(
      `/api/v1/get-project-by-categories?mobile=${phone}&mpin=${mpin}&cat_id=${cat_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const myPostedProjects = async (phone, mpin) => {
  return axios
    .post(`/api/v1/my-posted-projects?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};
export const getBuyRequests = async (phone, mpin) => {
  return axios
    .post(`/api/v1/get-buy-requests?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const createRazorpayOrderId = async amount => {
  return axios
    .post(
      `${getAppConfig().razorPayBaseUrl}/orders`,
      {
        amount: amount * 100,
        currency: 'INR',
      },
      {
        auth: {
          username: getAppConfig().razorPayApiKey,
          password: getAppConfig().razorPayKeySecret,
        },
        headers: {},
      },
    )
    .then(res => {
      return res.data;
    });
};

// I am a Telecaller
// Telecalling Projects

export const getTelecallingProjects = async (phone, mpin) => {
  return axios
    .post(`/api/v1/get-telecalling-projects?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const getStatusreProject = async (phone, mpin, re_project_id) => {
  return axios
    .post(
      `/api/v1/get-status-re-project?mobile=${phone}&mpin=${mpin}&re_project_id=${re_project_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getStatusprProject = async (phone, mpin, project_id) => {
  return axios
    .post(
      `/api/v1/get-status-pr-project?mobile=${phone}&mpin=${mpin}&project_id=${project_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getContactListOfProjects = async body => {
  return axios
    .post(
      `/api/v1/get-mobile-number?mobile=${body.phone}&mpin=${body.mpin}&property_id=${body.property_id}&project_type=${body.project_type}&telecaller_id=${body.telecaller_id}`,
    )
    .then(res => {
      return res.data;
    });
};

// Use "get-request-status" API instead of "get-status-re-project","get-status-pr-project"

export const getRequestStatus = async (
  phone,
  mpin,
  project_id,
  project_type,
  publisher_id,
) => {
  return axios
    .post(
      `/api/v1/get-request-status?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}&publisher_id=${publisher_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const sendTelecallerReqest = async (
  phone,
  mpin,
  project_id,
  project_type,
  posted_by,
) => {
  return axios
    .post(
      `/api/v1/send-telecaller-request?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}&posted_by=${posted_by}`,
    )
    .then(res => {
      return res.data;
    });
};
// I am a Telecaller request
// publisher sent a request to telecaller using i need a telecaller using +telecaller tab in projects to telemarketing
export const telecallerRequestsToPublisher = async (phone, mpin) => {
  return axios
    .post(
      `/api/v1/telecaller-requests-to-publisher?mobile=${phone}&mpin=${mpin}`,
    )
    .then(res => {
      return res.data;
    });
};
export const publisherRequestsToTelecaller = async (phone, mpin) => {
  return axios
    .post(
      `/api/v1/publisher-requests-to-telecaller?mobile=${phone}&mpin=${mpin}`,
    )
    .then(res => {
      return res.data;
    });
};
export const acceptPublisherRequest = async (phone, mpin, request_id) => {
  return axios
    .post(
      `/api/v1/accept-publisher-request?mobile=${phone}&mpin=${mpin}&request_id=${request_id}`,
    )
    .then(res => {
      return res.data;
    });
};
export const declinePublisherRequest = async (phone, mpin, request_id) => {
  return axios
    .post(
      `/api/v1/decline-publisher-request?mobile=${phone}&mpin=${mpin}&request_id=${request_id}`,
    )
    .then(res => {
      return res.data;
    });
};

// I need a Telecaller
// Need Telecaller

export const needTelecaller = async (phone, mpin) => {
  return axios
    .post(`/api/v1/need-telecaller?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};
export const reprojectsPriceList = async (
  phone,
  mpin,
  project_id,
  pay_type,
) => {
  return axios
    .post(
      `/api/v1/reprojects-price-list?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&pay_type=${pay_type}`,
    )
    .then(res => {
      return res.data;
    });
};

export const projectsPriceList = async (phone, mpin, project_id, pay_type) => {
  return axios
    .post(
      `/api/v1/projects-price-list?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&pay_type=${pay_type}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getProjectSubscriptionPacks = async (
  phone,
  mpin,
  pr_id,
  cat_id,
  pay_type,
) => {
  return axios
    .post(
      `/api/v1/get-project-subscription-packs?mobile=${phone}&mpin=${mpin}&pr_id=${pr_id}&cat_id=${cat_id}&pay_type=${pay_type}`,
    )
    .then(res => {
      return res.data;
    });
};

export const projectSubscriptionPaymentInit = async (
  phone,
  mpin,
  pr_id,
  cat_id,
  trans_id,
  pak_id,
  amount,
  pay_type,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    pr_id: pr_id,
    cat_id: cat_id,
    trans_id: trans_id,

    pak_id: pak_id,
    amount: amount,
  };
  return axios
    .post(
      `/api/v1/project-subscription-payment-init?mobile=${phone}&mpin=${mpin}&pr_id=${pr_id}&cat_id=${cat_id}&trans_id=${trans_id}&pak_id=${pak_id}&amount=${amount}&pay_type=${pay_type}`,
      body,
    )
    .then(res => {
      return res.data;
    });
};
export const projectSubscriptionPayment = async (
  phone,
  mpin,
  cat_id,
  trans_id,
  pak_id,
  amount,
  rzp_paymentid,
  rzp_orderid,
  project_id,
  pay_type,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    cat_id: cat_id,
    trans_id: trans_id,
    pak_id: pak_id,
    amount: amount,
    rzp_paymentid: rzp_paymentid,
    rzp_orderid: rzp_orderid,

    project_id: project_id,
  };
  return axios
    .post(
      `/api/v1/project-subscription-payment?mobile=${phone}&mpin=${mpin}&cat_id=${cat_id}&trans_id=${trans_id}&pak_id=${pak_id}&amount=${amount}&rzp_paymentid=${rzp_paymentid}&rzp_orderid=${rzp_orderid}&project_id=${project_id}&pay_type=${pay_type}`,
      body,
    )
    .then(res => {
      return res.data;
    });
};

// I need a Telecaller
// Budget

export const addBudget = async (phone, mpin) => {
  return axios
    .post(`/api/v1/add-budget?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const storeBudget = async (
  phone,
  mpin,
  project_id,
  project_type,
  budget,
) => {
  return axios
    .post(
      `/api/v1/store-budget?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}&budget=${budget}`,
    )
    .then(res => {
      return res.data;
    });
};
// I need a Telecaller request

export const acceptTelecallerRequest = async (phone, mpin, request_id) => {
  return axios
    .post(
      `/api/v1/accept-telecaller-request?mobile=${phone}&mpin=${mpin}&request_id=${request_id}`,
    )
    .then(res => {
      return res.data;
    });
};
export const declineTelecallerRequest = async (phone, mpin, request_id) => {
  return axios
    .post(
      `/api/v1/decline-telecaller-request?mobile=${phone}&mpin=${mpin}&request_id=${request_id}`,
    )
    .then(res => {
      return res.data;
    });
};

//

export const getAllTelecallerProfiles = async (
  phone,
  mpin,
  project_id,
  project_type,
) => {
  return axios
    .post(
      `/api/v1/get-all-telecaller-profiles?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}`,
    )
    .then(res => {
      return res.data;
    });
};

export const telecallerRequestStatus = async (
  phone,
  mpin,
  project_id,
  project_type,
  telecaller_id,
) => {
  return axios
    .post(
      `/api/v1/telecaller-request-status?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}&telecaller_id=${telecaller_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const telecallerRequestStatusOfAgents = async (
  phone,
  mpin,
  project_id,
  project_type,
  telecaller_id,
) => {
  return axios
    .post(
      `/api/v1/auth-telecaller-request-status?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}&telecaller_id=${telecaller_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const sendRequestToTelecaller = async (
  phone,
  mpin,
  project_id,
  project_type,
  telecaller_id,
) => {
  return axios
    .post(
      `/api/v1/send-request-to-telecaller?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}&telecaller_id=${telecaller_id}`,
    )
    .then(res => {
      return res.data;
    });
};

export const sendRequestToTelecallerForAuth = async (
  phone,
  mpin,
  project_id,
  project_type,
  telecaller_id,
) => {
  return axios
    .post(
      `/api/v1/auth-agent-request-to-telecaller?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}&telecaller_id=${telecaller_id}`,
    )
    .then(res => {
      return res.data;
    });
};

// Use "accept-request" API instead of "accept-telecaller-request","accept-publisher-request"

export const acceptRequestApi = async (phone, mpin, request_id) => {
  return axios
    .post(
      `/api/v1/accept-request?mobile=${phone}&mpin=${mpin}&request_id=${request_id}`,
    )
    .then(res => {
      return res.data;
    });
};

// Use "decline-request" API instead of "decline-telecaller-request","decline-publisher-request"

export const declineRequestApi = async (phone, mpin, request_id) => {
  return axios
    .post(
      `/api/v1/decline-request?mobile=${phone}&mpin=${mpin}&request_id=${request_id}`,
    )
    .then(res => {
      return res.data;
    });
};

// Telemaketing call recording upload

export const storeCallDetails = async (
  phone,
  mpin,
  cust_mobile,
  cust_name,
  occupation,
  feedback,
  call_desc,
  recordingData,
  correlationId,
  call_again_date,
) => {
  const result = await axios
    .post(
      `/api/v1/store-call-details?mobile=${phone}&mpin=${mpin}&cust_mobile=${cust_mobile}&cust_name=${cust_name}&occupation=${occupation}&feedback=${feedback}&call_desc=${call_desc}&correlation_id=${correlationId}&call_again_date=${call_again_date}`,
    )
    .catch(error => console.log('store-call-details error is ', error));
  console.log(result);
  return result;
};

export const assignedProjectsTelecaller = async (phone, mpin) => {
  return axios
    .post(`/api/v1/assigned-projects-telecaller?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const checkTelecallingStatus = async (
  phone,
  mpin,
  project_id,
  project_type,
) => {
  return axios
    .post(
      `/api/v1/check-telecalling-status?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}`,
    )
    .then(res => {
      return res.data;
    });
};

// Publisher Tab MyTelecallers
export const assignedTelecallersPublisher = async (mobile, mpin) => {
  return axios
    .post(
      `/api/v1/assigned-telecallers-publisher?mobile=${mobile}&mpin=${mpin}`,
    )
    .then(res => {
      return res.data;
    });
};

export const activeInactiveTelecaller = async (
  mobile,
  mpin,
  request_id,
  active_inactive,
) => {
  return axios
    .post(
      `/api/v1/active-inactive-telecaller?mobile=${mobile}&mpin=${mpin}&request_id=${request_id}&active_inactive=${active_inactive}`,
    )
    .then(res => {
      return res.data;
    });
};

//  CallsListPublisher

export const getCallHistoryPublisher = async (
  mobile,
  mpin,
  project_id,
  telecaller_id,
  project_name,
  telecaller_name,
  project_type,
) => {
  return axios
    .post(
      `/api/v1/get-call-history-publisher?mobile=${mobile}&mpin=${mpin}&property_id=${project_id}&telecaller_id=${telecaller_id}&property_name=${project_name}&telecaller_name=${telecaller_name}&property_type=${project_type}`,
    )
    .then(res => {
      return res.data;
    });
};

export const changeCallStatus = async (
  mobile,
  mpin,
  call_id,
  telecaller_id,
  call_status,
  call_price,
) => {
  return axios
    .post(
      `/api/v1/change-call-status?mobile=${mobile}&mpin=${mpin}&call_id=${call_id}&telecaller_id=${telecaller_id}&call_status=${call_status}&call_price=${call_price}`,
    )
    .then(res => {
      return res.data;
    });
};

export const telecallerEarnings = async (mobile, mpin) => {
  return axios
    .post(`/api/v1/telecaller-earnings?mobile=${mobile}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const getCallHistoryTelecaller = async (
  mobile,
  mpin,
  project_id,
  telecaller_id,
  project_name,
  publisher_name,
  project_type,
) => {
  return axios
    .post(
      `/api/v1/get-call-history-telecaller?mobile=${mobile}&mpin=${mpin}&property_id=${project_id}&telecaller_id=${telecaller_id}&property_name=${project_name}&publisher_name=${publisher_name}&property_type=${project_type}`,
    )
    .then(res => {
      return res.data;
    });
};

// Youtube Video List

export const getYoutubeVideoList = async category => {
  try {
    const body = {
      category,
    };
    const result = await axios.post(`/api/v1/get-videos?category=${category}`);
    console.log('result', result);
    return result?.data;
  } catch (error) {
    console.log('error', error);
  }
};

export const getPopularRealestateProjects = async (phone, mpin) => {
  try {
    const body = {
      mobile: phone,
      mpin: mpin,
    };
    const result = await axios.post(
      `/api/v1/get-popular-realestate-projects`,
      body,
    );
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.log(error);
  }
};

export const checkPublisherStatus = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/check-publisher-status`, body);
  console.log(result.data);
  return result.data;
};

export const addProjectsDetails = async body => {
  try {
    const result = await axios.post(`/api/v1/add-projects-details`, body);
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.log(error);
  }
};

export const updateProjectsDetails = async body => {
  console.log('body', JSON.stringify(body));
  // let data = JSON.stringify(body);
  try {
    const result = await axios.post(`/api/v1/update-property-details`, body);
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.log(error);
  }
};

export const getAmenitiesList = async (phone, mpin, propertyType) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_type: propertyType,
  };
  const result = await axios.post(`/api/v1/get-amenities`, body);
  console.log(result.data);
  return result.data;
};

export const updateProjectsLocation = async body => {
  const result = await axios.post(`/api/v1/update-property-location`, body);
  console.log(result.data);
  return result.data;
};

export const updateProjectsAmenities = async body => {
  const result = await axios.post(`/api/v1/update-property-amenities`, body);
  console.log(result.data);
  return result.data;
};

export const getStateList = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/fetch-all-states`, body);
  console.log(result.data);
  return result.data;
};

export const getCityList = async (phone, mpin, stateId) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    state_id: stateId,
  };
  const result = await axios.post(`/api/v1/fetch-all-cities`, body);
  console.log(result.data);
  return result.data;
};

export const updateProjectsMedia = async (body, imageData) => {
  try {
    console.log('body', body, imageData);
    const result = await axios.post(
      `/api/v1/update-property-media?mobile=${body.mobile}&mpin=${body.mpin}&property_id=${body.property_id}&website=${body.website}&social_media_link=${body.social_media_link}&youtube_link=${body.youtube_link}`,
      imageData,
      imageData?._parts?.length > 0 && {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    console.log('result', result.data);
    return result.data;
  } catch (error) {
    console.log('error', error);
  }
};

export const getPropertyDetailsData = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/get-property-details`, body);
  console.log(result.data);
  return result.data;
};

export const getAllPropertyDetailsData = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/get-all-property-details`, body);
  console.log(result.data);
  return result.data;
};

export const getAmenitiesData = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/get-property-amenities`, body);
  console.log(result.data);
  return result.data;
};

export const getLocationData = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/get-property-location`, body);
  console.log(result.data);
  return result.data;
};

export const getMediaData = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/get-property-media`, body);
  console.log(result.data);
  return result.data;
};

export const deletePlots = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/del-plots`, body);
  console.log(result.data);
  return result.data;
};

export const deleteFlats = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/del-flats`, body);
  console.log(result.data);
  return result.data;
};

export const deleteVillas = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/del-villas`, body);
  console.log(result.data);
  return result.data;
};

export const deleteHighlights = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/del-highlights`, body);
  console.log(result.data);
  return result.data;
};

export const getAmenitiesOfProject = async (phone, mpin, property_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(
    `/api/v1/get-property-details-amenities`,
    body,
  );
  console.log(result.data);
  return result.data;
};

export const getPublisherDetailsOfProject = async (
  phone,
  mpin,
  property_id,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: property_id,
  };
  const result = await axios.post(`/api/v1/get_publisher-details`, body);
  console.log(result.data);
  return result.data;
};

export const uploadComtact = async (body, imageData) => {
  try {
    console.log('body', body);
    const result = await axios.post(
      `/api/v1/upload_contacts?mobile=${body.mobile}&mpin=${body.mpin}&property_id=${body.property_id}&property_type=${body.property_type}`,
      imageData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    console.log('result', result.data);
    return result.data;
  } catch (error) {
    console.log('error', error);
  }
};

export const getPropertyPrice = async (
  mobile,
  mpin,
  project_id,
  property_type,
) => {
  return axios
    .post(
      `/api/v1/get-property-price?mobile=${mobile}&mpin=${mpin}&property_id=${project_id}&property_type=${property_type}`,
    )
    .then(res => {
      return res.data;
    });
};

export const acceptCallsTelecallerRequest = async (phone, mpin, item) => {
  const {project_id, telecaller_id, project_name, publisher_name} = item;
  return axios
    .post(
      `/api/v1/get-accepted-calls-telecaller?mobile=${phone}&mpin=${mpin}&property_id=${project_id}&telecaller_id=${telecaller_id}&property_name=${project_name}&publisher_name=${publisher_name}&property_type=re`,
    )
    .then(res => {
      return res.data;
    });
};
export const disputeCallsTelecallerRequest = async (phone, mpin, item) => {
  const {project_id, telecaller_id, project_name, publisher_name} = item;
  return axios
    .post(
      `/api/v1/get-disputed-calls-telecaller?mobile=${phone}&mpin=${mpin}&property_id=${project_id}&telecaller_id=${telecaller_id}&property_name=${project_name}&publisher_name=${publisher_name}&property_type=re`,
    )
    .then(res => {
      return res.data;
    });
};

export const acceptCallsPublisherRequest = async (phone, mpin, item) => {
  const {project_id, telecaller_id, project_name, telecaller_name} = item;
  return axios
    .post(
      `/api/v1/get-accepted-calls-publisher?mobile=${phone}&mpin=${mpin}&property_id=${project_id}&telecaller_id=${telecaller_id}&property_name=${project_name}&telecaller_name=${telecaller_name}&property_type=re`,
    )

    .then(res => {
      return res.data;
    });
};
export const disputeCallsPublisherRequest = async (phone, mpin, item) => {
  const {project_id, telecaller_id, project_name, telecaller_name} = item;
  return axios
    .post(
      `/api/v1/get-disputed-calls-publisher?mobile=${phone}&mpin=${mpin}&property_id=${project_id}&telecaller_id=${telecaller_id}&property_name=${project_name}&telecaller_name=${telecaller_name}&property_type=re`,
    )
    .then(res => {
      return res.data;
    });
};

export const storeCallInitiationDetail = async body => {
  console.log('body', body);
  return axios.post(`/api/v1/store-call-initiation_details`, body).then(res => {
    return res.data;
  });
};

export const activeInactiveProperty = async (
  mobile,
  mpin,
  property_id,
  active_inactive,
) => {
  return axios
    .post(
      `/api/v1/property-active-inactive?mobile=${mobile}&mpin=${mpin}&property_id=${property_id}&active_inactive=${active_inactive}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getCallCharges = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/call-charges`, body);
  console.log(result.data);
  return result.data;
};

export const getCallStatus = async (phone, mpin, correlation_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    correlation_id: correlation_id,
  };
  const result = await axios.post(`/api/v1/call-status`, body);
  console.log(result.data);
  return result.data;
};

export const getRealestatePropertySubscriptionPacks = async (
  phone,
  mpin,
  pr_id,
  cat_id,
  pay_type,
) => {
  return axios
    .post(
      `/api/v1/get-re-subscription-packs?mobile=${phone}&mpin=${mpin}&pr_id=${pr_id}&cat_id=${cat_id}&pay_type=${pay_type}`,
    )
    .then(res => {
      return res.data;
    });
};

export const updateAuthAgentProfile = async (body, imageData) => {
  const {
    mobile,
    mpin,
    email,
    state_id,
    city_id,
    address,
    experience,
    previous_companies,
    about_me,
    company_name,
    team_size,
  } = body;
  const result = await axios.post(
    `/api/v1/update-auth-agent-profile?mobile=${mobile}&mpin=${mpin}&email=${email}&state_id=${state_id}&city_id=${city_id}&address=${address}&experience=${experience}&previous_companies=${previous_companies}&about_me=${about_me}&company_name=${company_name}&team_size=${team_size}`,
    imageData,
    imageData?._parts?.length > 0 && {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );
  console.log(result.data);
  return result.data;
};

export const updateAgentBankDetails = async body => {
  const result = await axios.post(`/api/v1/update-auth-agent-kyc`, body);
  console.log(result.data);
  return result.data;
};

export const allowBroker = async body => {
  const result = await axios.post(`/api/v1/allow-brokers`, body);
  console.log(result.data);
  return result.data;
};

export const getAllListAgentProperties = async body => {
  const result = await axios.post(`/api/v1/list-agent-properties`, body);
  console.log(result.data);
  return result.data;
};
export const getAuthAgentEnquiries = async body => {
  const result = await axios.post(`/api/v1/authagent-enquiries`, body);
  console.log(result.data);
  return result.data;
};

export const getAgentCityProperties = async body => {
  const result = await axios.post(`/api/v1/get-agent-city-properties`, body);
  console.log(result.data);
  return result.data;
};

export const buySubscriptionAgent = async (phone, mpin, pack_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    pack_id: pack_id,
  };
  const result = await axios.post(
    `/api/v1/zeropay-auth-agent-subscription`,
    body,
  );
  console.log('buySubscriptionAgent', result.data);
  return result.data;
};

export const agentsSubscriptionFee = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/get-auth-agent-subscriptions`, body);
  console.log(result.data);
  return result.data;
};

export const getKycDetails = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/get-kyc-details`, body);
  console.log(result.data);
  return result.data;
};

export const getProfileAgentStatus = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/profile-completed-status`, body);
  console.log(result.data);
  return result.data;
};

export const getAgentProfileDetails = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/get-auth-agent-profile`, body);
  console.log(result.data);
  return result.data;
};

export const getAgentCities = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/get-filter-cities`, body);
  console.log(result.data);
  return result.data;
};

export const fillterAgentProperties = async body => {
  const result = await axios.post(`/api/v1/get-filter-city-properties`, body);
  console.log(result.data);
  return result.data;
};

export const sendRequestToPublisherForAgent = async (
  phone,
  mpin,
  propertyId,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: propertyId,
  };
  const result = await axios.post(`/api/v1/send-request-to-publisher`, body);
  console.log(result.data);
  return result.data;
};

export const alreadySendRequestToPublisherForAgent = async (
  phone,
  mpin,
  propertyId,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_id: propertyId,
  };
  const result = await axios.post(`/api/v1/already-request-sent`, body);
  console.log(result.data);
  return result.data;
};

export const getBokerRequestToPublisher = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(
    `/api/v1/get-broker-requests-to-publisher`,
    body,
  );
  console.log(result.data);
  return result.data;
};

export const acceptDeclineBrokerRequest = async (
  phone,
  mpin,
  accept_decline,
  request_id,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    accept_decline: accept_decline,
    request_id: request_id,
  };
  const result = await axios.post(
    `/api/v1/accept-decline-broker-request`,
    body,
  );
  console.log(result.data);
  return result.data;
};

export const getAuthAgentMyProperties = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/auth-agent-my-properties`, body);
  console.log(result.data);
  return result.data;
};

export const authAgentPropertyDelete = async (phone, mpin, request_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    request_id: request_id,
  };
  const result = await axios.post(`/api/v1/auth-agent-property-delete`, body);
  console.log(result.data);
  return result.data;
};

export const authAgentEnquiresDelete = async (phone, mpin, enquiry_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    enquiry_id: enquiry_id,
  };
  const result = await axios.post(`/api/v1/delete-authagent-enquiry`, body);
  console.log(result.data);
  return result.data;
};
// export const getAuth = async (prid) => {
//   const body = {
//     prid:prid
//   };
//   const result = await axios.post(`/api/v1/get-realestate-project-detials`, body);
//   console.log(result.data);
//   return result.data;
// };

export const assignedTelecallersAgents = async (mobile, mpin) => {
  return axios
    .post(
      `/api/v1/assigned-telecallers-auth-agent?mobile=${mobile}&mpin=${mpin}`,
    )
    .then(res => {
      return res.data;
    });
};

export const activeInactiveTelecallerAgents = async (
  mobile,
  mpin,
  request_id,
  active_inactive,
) => {
  return axios
    .post(
      `/api/v1/active-inactive-telecaller-auth-agent?mobile=${mobile}&mpin=${mpin}&request_id=${request_id}&active_inactive=${active_inactive}`,
    )
    .then(res => {
      return res.data;
    });
};

export const acceptCallsAgentsRequest = async (phone, mpin, item) => {
  const {project_id, telecaller_id, project_name, telecaller_name} = item;
  return axios
    .post(
      `/api/v1/get-accepted-calls-auth-agent?mobile=${phone}&mpin=${mpin}&property_id=${project_id}&telecaller_id=${telecaller_id}&property_name=${project_name}&telecaller_name=${telecaller_name}&property_type=re`,
    )

    .then(res => {
      return res.data;
    });
};
export const disputeCallsAgentsRequest = async (phone, mpin, item) => {
  const {project_id, telecaller_id, project_name, telecaller_name} = item;
  return axios
    .post(
      `/api/v1/get-disputed-calls-auth-agent?mobile=${phone}&mpin=${mpin}&property_id=${project_id}&telecaller_id=${telecaller_id}&property_name=${project_name}&telecaller_name=${telecaller_name}&property_type=re`,
    )
    .then(res => {
      return res.data;
    });
};

export const getCallHistoryAgents = async (
  mobile,
  mpin,
  project_id,
  telecaller_id,
  project_name,
  telecaller_name,
  project_type,
) => {
  return axios
    .post(
      `/api/v1/get-call-history-auth-agent?mobile=${mobile}&mpin=${mpin}&property_id=${project_id}&telecaller_id=${telecaller_id}&property_name=${project_name}&telecaller_name=${telecaller_name}&property_type=${project_type}`,
    )
    .then(res => {
      return res.data;
    });
};

export const changeAgentsCallStatus = async (
  mobile,
  mpin,
  call_id,
  telecaller_id,
  call_status,
  call_price,
) => {
  return axios
    .post(
      `/api/v1/change-call-status-auth-agent?mobile=${mobile}&mpin=${mpin}&call_id=${call_id}&telecaller_id=${telecaller_id}&call_status=${call_status}&call_price=${call_price}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getAllAuthTelecallerProfiles = async (
  phone,
  mpin,
  project_id,
  project_type,
) => {
  return axios
    .post(
      `/api/v1/auth-telecaller-profiles?mobile=${phone}&mpin=${mpin}&project_id=${project_id}&project_type=${project_type}`,
    )
    .then(res => {
      return res.data;
    });
};

export const fillterAllAgentProperties = async (
  phone,
  mpin,
  state_id,
  city_id,
  property_types,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    state_id,
    city_id,
    property_types,
  };
  const result = await axios.post(`/api/v1/auth-agent-filter-properties`, body);
  console.log(result.data);
  return result.data;
};

export const getAgentsStateList = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/auth-agent-property-states`, body);
  console.log(result.data);
  return result.data;
};

export const getAgentsCityList = async (phone, mpin, stateId) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    state_id: stateId,
  };
  const result = await axios.post(`/api/v1/auth-agent-property-cities`, body);
  console.log(result.data);
  return result.data;
};

export const getAgentsSearchProperty = async (phone, mpin, project) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    property_name: project,
  };
  const result = await axios.post(`/api/v1/auth-agent-search-properties`, body);
  console.log(result.data);
  return result.data;
};

export const sendEnquiryRequestToAgent = async body => {
  const result = await axios.post(`/api/v1/authagent-enquiry-form`, body);
  console.log(result.data);
  return result.data;
};

export const getAllRealEstateAgentsList = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/real-estate-agents`, body);
  console.log(result.data);
  return result.data;
};

export const getRealEstateAgentProfileDetails = async body => {
  return axios.post(`/api/v1/real-estate-agent-details`, body).then(res => {
    return res.data;
  });
};

export const searchAgentsProfiles = async (phone, mpin, state_id, city_id) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    state_id: state_id,
    city_id: city_id,
  };
  const result = await axios.post(`/api/v1/search-real-estate-agents`, body);
  console.log(result.data);
  return result.data;
};

export const myOrgainLeadsRequests = async (phone, mpin) => {
  return axios
    .post(`/api/v1/realestate-organic-leads?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const myRequestsBookNowList = async (phone, mpin) => {
  return axios
    .post(`/api/v1/get-request-booknow-details?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const deleteMyProperty = async (phone, mpin, propertyId) => {
  return axios
    .post(
      `/api/v1/delete-realestate-project?mobile=${phone}&mpin=${mpin}&property_id=${propertyId}`,
    )
    .then(res => {
      return res.data;
    });
};
export const deleteMyProduct = async (phone, mpin, productId) => {
  return axios
    .post(
      `/api/v1/product-delete?mobile=${phone}&mpin=${mpin}&product_id=${productId}`,
    )
    .then(res => {
      return res.data;
    });
};

export const getOrgainLeadsRequests = async (phone, mpin, propertyId) => {
  return axios
    .post(
      `/api/v1/get-realestate-project-detials-organic-leads?mobile=${phone}&mpin=${mpin}&property_id=${propertyId}`,
    )
    .then(res => {
      return res.data;
    });
};

export const checkAgentsSubscription = async (phone, mpin) => {
  return axios
    .post(`/api/v1/check-auth-agent-subscription?mobile=${phone}&mpin=${mpin}`)
    .then(res => {
      return res.data;
    });
};

export const agentsSubscriptionPaymentInit = async (
  phone,
  mpin,
  trans_id,
  pack_id,
  amount,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    trans_id: trans_id,
    amount: amount,
    pack_id: pack_id,
  };
  const result = await axios
    .post(`/api/v1/auth-agent-payment-init`, body)
    .catch(error =>
      console.log('realestate-subscription-payment-init error is ', error),
    );
  console.log(result.data);
  return result.data;
};

export const agentsSubsciptionPayment = async (
  phone,
  mpin,
  trans_id,
  amount,
  pak_id,
  payment_id,
  order_id,
  payType,
) => {
  const body = {
    mobile: phone,
    mpin: mpin,
    trans_id: trans_id,
    pack_id: pak_id,
    amount: amount,
    rzp_paymentid: payment_id,
    rzp_orderid: order_id,
    paytype: payType,
  };
  return axios
    .post(`/api/v1/add-auth-agent-subscription-fee`, body)
    .then(res => {
      return res.data;
    });
};

export const getAdvertisementByPage = async body => {
  return axios.post(`/api/v1/get-ads`, body).then(res => {
    return res.data;
  });
};

export const updateRequestBookNowDetails = async body => {
  return axios
    .post(`/api/v1/update-request-booknow-details`, body)
    .then(res => {
      return res.data;
    });
};

export const updateShareAndEarn = async body => {
  return axios
    .post(`/api/v1/share-and-earn-link-properties`, body)
    .then(res => {
      console.log('updateShareAndEarn', res);
      return res;
    });
};

export const addServicesDetails = async body => {
  const result = await axios.post(`/api/v1/add-service-publisher`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getServicesCategories = async body => {
  const result = await axios.post(
    `/api/v1/get-service-categories-publisher`,
    body,
  );

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateServicesContactDetails = async body => {
  const result = await axios.post(
    `/api/v1/update-service-contact-details-publisher`,
    body,
  );

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateServicesHighlights = async body => {
  const result = await axios.post(
    `/api/v1/update-services-and-highlights-publisher`,
    body,
  );

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getServicesDetails = async body => {
  const result = await axios.post(`/api/v1/get-publisher-services`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateServicesImages = async (body, imageData) => {
  try {
    const result = await axios.post(
      `/api/v1/update-service-images-publisher?mobile=${body.mobile}&mpin=${body.mpin}&service_id=${body.service_id}&website=${body.website}&social_media_link=${body.social_media_link}&youtube_link=${body.youtube_link}`,
      imageData,
      {
        headers: {
          'Content-Type': 'multipart/form-data', // Ensure correct Content-Type
        },
      },
    );
    // let response = JSON.parse(JSON.stringify(result?.data));
    console.log('response', result);
    return result;
  } catch (error) {
    console.log('error', error);
  }
};

export const getServicesDetailsById = async body => {
  const result = await axios.post(
    `/api/v1/get-service-details-publisher`,
    body,
  );

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateServicesDetails = async body => {
  const result = await axios.post(`/api/v1/update-service-publisher`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getServicesPackagesList = async body => {
  const result = await axios.post(
    `/api/v1/get-service-subscription-packs-publisher`,
    body,
  );

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const servicesPaymentInit = async body => {
  const result = await axios.post(
    `/api/v1/service-subscription-payment-init-publisher`,
    body,
  );

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateServicesPayment = async body => {
  const result = await axios.post(
    `/api/v1/service-subscription-payment-publisher`,
    body,
  );

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getUsersList = async body => {
  const result = await axios.post(`/api/v1/get_executive_users_list`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getShareAndEarnDetails = async body => {
  const result = await axios.post(`/api/v1/get-se-budget-bidding`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getAllRealEstateProductsList = async (phone, mpin) => {
  const body = {
    mobile: phone,
    mpin: mpin,
  };
  const result = await axios.post(`/api/v1/product-showcase`, body);
  console.log(result.data);
  return result.data;
};

export const updateShareAndEarnBudgetProperties = async body => {
  return axios.post(`/api/v1/update-share-and-earn-budget`, body).then(res => {
    return res.data;
  });
};

export const updateShareAndEarnBudgetServices = async body => {
  return axios.post(`/api/v1/update-service-se-budget`, body).then(res => {
    return res.data;
  });
};
export const updateShareAndEarnBudgetProducts = async body => {
  return axios.post(`/api/v1/update-product-se-budget`, body).then(res => {
    return res.data;
  });
};

export const getShareAndEarnBudgetProperties = async body => {
  return axios.post(`/api/v1/get-se-budget-bidding`, body).then(res => {
    return res.data;
  });
};

export const getShareAndEarnBudgetServices = async body => {
  return axios.post(`/api/v1/get-service-se-budget-bidding`, body).then(res => {
    return res.data;
  });
};
export const getShareAndEarnBudgetProducts = async body => {
  return axios.post(`/api/v1/get-product-se-budget-bidding`, body).then(res => {
    return res.data;
  });
};

export const updateShareAndEarnProducts = async body => {
  return axios.post(`/api/v1/share-and-earn-link-products`, body).then(res => {
    console.log('updateShareAndEarnProducts', res);
    return res;
  });
};
export const updateShareAndEarnServices = async body => {
  return axios.post(`/api/v1/share-and-earn-link-services`, body).then(res => {
    return res;
  });
};

export const getShareAndEarnUserSharingsReport = async body => {
  return axios
    .post(`/api/v1/share-and-earn-item-wise-report-user`, body)
    .then(res => {
      return res.data;
    });
};

export const getShareAndEarnUserReportProperty = async body => {
  return axios
    .post(`/api/v1/share-and-earn-user-report-property`, body)
    .then(res => {
      return res.data;
    });
};

export const getShareAndEarnUserReportProducts = async body => {
  return axios
    .post(`/api/v1/share-and-earn-user-report-product`, body)
    .then(res => {
      return res.data;
    });
};

export const getShareAndEarnUserReportServices = async body => {
  return axios
    .post(`/api/v1/share-and-earn-user-report-service`, body)
    .then(res => {
      return res.data;
    });
};

export const getTotalEarningsWalletBalance = async body => {
  return axios
    .post(`/api/v1/get-total-earnings-walletbalance`, body)
    .then(res => {
      return res.data;
    });
};

export const getShareAndEarnPublisherReportProducts = async body => {
  return axios
    .post(`/api/v1/share-and-earn-publisher-report-product`, body)
    .then(res => {
      return res.data;
    });
};
export const getShareAndEarnPublisherReportServices = async body => {
  return axios
    .post(`/api/v1/share-and-earn-publisher-report-service`, body)
    .then(res => {
      return res.data;
    });
};

export const getShareAndEarnPublisherReportProperty = async body => {
  return axios
    .post(`/api/v1/share-and-earn-publisher-report-property`, body)
    .then(res => {
      return res.data;
    });
};

export const getShareAndEarnPublisherLatest25 = async body => {
  return axios
    .post(`/api/v1/share-and-earn-report-publisher-latest-25`, body)
    .then(res => {
      return res;
    });
};
export const getShareAndEarnUserReportLatest25 = async body => {
  return axios
    .post(`/api/v1/share-and-earn-report-user-latest-25`, body)
    .then(res => {
      return res;
    });
};

export const requestProduct = async body => {
  return axios.post(`/api/v1/product-requests`, body).then(res => {
    return res;
  });
};

export const shareAndEarnUserSummeryReport = async body => {
  return axios
    .post(`/api/v1/share-and-earn-user-summery-report`, body)
    .then(res => {
      return res;
    });
};

export const shareAndEarnPublisherSummeryReport = async body => {
  return axios
    .post(`/api/v1/share-and-earn-publisher-summery-report`, body)
    .then(res => {
      return res;
    });
};

export const shareAndEarnUserDateReport = async body => {
  return axios
    .post(`/api/v1/share-and-earn-user-date-report`, body)
    .then(res => {
      return res;
    });
};

export const shareAndEarnPublisherDateReport = async body => {
  return axios
    .post(`/api/v1/share-and-earn-publisher-date-report`, body)
    .then(res => {
      return res;
    });
};

export const shareAndEarnTotalUserDateReport = async body => {
  return axios
    .post(`/api/v1/share-and-earn-date-report-user`, body)
    .then(res => {
      return res;
    });
};

export const shareAndEarnTotalPublisherDateReport = async body => {
  return axios
    .post(`/api/v1/share-and-earn-date-report-publisher`, body)
    .then(res => {
      return res;
    });
};

export const shareAndEarnTotalUserSummeryReport = async body => {
  return axios
    .post(`/api/v1/share-and-earn-item-wise-report-user`, body)
    .then(res => {
      return res;
    });
};

export const shareAndEarnTotalPublisherSummeryReport = async body => {
  return axios
    .post(`/api/v1/share-and-earn-date-report-publisher`, body)
    .then(res => {
      return res;
    });
};

export const productShowcaseShareEarn = async body => {
  return axios.post(`/api/v1/product-showcase-share-earn`, body).then(res => {
    return res;
  });
};

export const getRealestateProjectsShareEarn = async body => {
  return axios
    .post(`/api/v1/get-realestate-projects-share-earn`, body)
    .then(res => {
      return res;
    });
};

export const showAllServicesShareEarn = async body => {
  return axios.post(`/api/v1/show-all-services-share-earn`, body).then(res => {
    return res;
  });
};

export const updateShareAndEarnBiddingProperties = async body => {
  return axios.post(`/api/v1/update-share-and-earn-bidding`, body).then(res => {
    return res.data;
  });
};

export const updateShareAndEarnBiddingServices = async body => {
  return axios.post(`/api/v1/update-service-se-bidding`, body).then(res => {
    return res.data;
  });
};
export const updateShareAndEarnBiddingProducts = async body => {
  return axios.post(`/api/v1/update-product-se-bidding`, body).then(res => {
    return res.data;
  });
};

export const myRealestateAllProjects = async (per_page, page) => {
  return axios
    .post(
      `/api/v1/get-realestate-properties-pagination?per_page=${per_page}&page=${page}`,
    )
    .then(res => {
      return res.data;
    });
};

export const myRealestateAllAgents = async (per_page, page, mobile, mpin) => {
  return axios
    .post(
      `/api/v1/real-estate-agents-pagination?per_page=${per_page}&page=${page}&mobile=${mobile}&mpin=${mpin}`,
    )
    .then(res => {
      return res.data;
    });
};

export const deleteMyService = async (phone, mpin, serviceId) => {
  return axios
    .post(
      `/api/v1/delete-service-publisher?mobile=${phone}&mpin=${mpin}&service_id=${serviceId}`,
    )
    .then(res => {
      return res.data;
    });
};

export const updateShareAndEarnLink = async body => {
  return axios.post(`/api/v1/update-share-and-earn-link`, body).then(res => {
    return res.data;
  });
};
