const {default: getAppConfig} = require('../config/appconfig');

const initUrl = getAppConfig().siteBaseUrl;
// const initUrl = 'https://traoinvestor.com';

//! 1 Send OTP Code Service Method
async function sendMobileOTP(phoneNumber) {
  const body = {
    phone: phoneNumber,
  };

  const result = await fetch(
    `${initUrl}/api/v1/send-otp?mobile=${phoneNumber}`,
    {
      method: 'post',
      body: JSON.stringify(body),
      headers: {'Content-Type': 'application/json'},
    },
  );
  return await result.json();
}

//! 2 Create Account Service Method
async function createAccount(phoneNumber, otp, fcmToken) {
  const body = {
    phone: phoneNumber,
    // reference_code: referenceCode,
    otp: otp,
    device_id: fcmToken,
  };

  const result = await fetch(
    `${initUrl}/api/v1/verify-otp?otp=${otp}&mobile=${phoneNumber}&device_id=${fcmToken}`,
    {
      method: 'post',
      body: JSON.stringify(body),
      headers: {'Content-Type': 'application/json'},
    },
  );
  return await result.json();
}

//! 3 Generate Login OTP
async function generateLoginOTP(phone, password) {
  const body = {
    phone,
    password,
  };
  const result = await fetch(
    'http://localhost:3000/investment/generate-login-otp',
    {
      method: 'post',
      body: JSON.stringify(body),
      headers: {'Content-Type': 'application/json'},
    },
  );
  const respond = await result.json();
  console.log(respond);
  console.log(result.status);
}

//! 4 Process Login Service Method
async function processLogin(phone, password, fcmToken) {
  const body = {
    phone: phone,
    password: password,
    // mpin:mpin,
    device_id: fcmToken,
  };
  const result = await fetch(
    `${initUrl}/api/v1/login?mobile=${phone}&password=${password}&cpassword=${password}&device_id=${fcmToken}`,
    {
      method: 'post',
      body: JSON.stringify(body),
      headers: {'Content-Type': 'application/json'},
    },
  );
  const respond = await result.json();
  console.log(respond);
  return respond;
}

//! 5 Set Account Password
async function setLogout() {
  const body = {};
  const result = await fetch(`${initUrl}/api/v1/logout`, {
    method: 'post',
    body: JSON.stringify(body),
    headers: {
      'Content-Type': 'application/json',
      // Authorization: `Bearer${token}`,
    },
  });
  return await result.json();
}

//! 6 Set Account Transaction Pin
async function setAccountTransactionPin(
  mobile,
  otp,
  name,
  password,
  confirmPassword,
  mpin,
  confirm_mpin,
  fcmToken,
) {
  const body = {
    name: name,
    mobile: mobile,
    otp: otp,
    password: password,
    cpassword: confirmPassword,
    mpin: mpin,
    cmpin: confirm_mpin,
    device_id: fcmToken,
  };
  const result = await fetch(`${initUrl}/api/v1/register`, {
    method: 'post',
    body: JSON.stringify(body),
    headers: {
      'Content-Type': 'application/json',
    },
  });
  console.log('Result', result);
  return result;
}

async function setWebAccountTransactionPin(
  mobile,
  password,
  mpin,
  confirm_mpin,
) {
  const body = {
    mobile: mobile,
    password: password,
    mpin: mpin,
    cmpin: confirm_mpin,
  };
  const result = await fetch(
    `${initUrl}/api/v1/generate-mpin?mobile=${mobile}&password=${password}&mpin=${mpin}&cmpin=${confirm_mpin}`,
    {
      method: 'post',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );
  console.log('Result', result);
  return await result.json();
}

//! 7 set Personal Details
async function setPersonalDetails(
  id,
  first_name,
  father_name,
  email,
  address,
  token,
) {
  const body = {
    id,
    first_name,
    father_name,
    email,
    address,
  };

  const result = await fetch(`${initUrl}/investment/set-account-deatils`, {
    method: 'post',
    body: JSON.stringify(body),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer${token}`,
    },
  });
  return await result.json();
}

//! 8 Login using MPIN

async function processLoginMPIN(phone, mpin) {
  const body = {
    mobile: phone,
    // password:password,
    mpin: mpin,
  };
  const result = await fetch(
    `${initUrl}/api/v1/start?mobile=${phone}&mpin=${mpin}`,
    {
      method: 'post',
      body: JSON.stringify(body),
      headers: {'Content-Type': 'application/json'},
    },
  );
  const respond = await result.json();
  console.log(respond);
  return respond;
}

//9. Forget Password send otp

async function sendForgetPasswordOTP(phoneNumber) {
  const body = {
    mobile: phoneNumber,
  };

  const result = await fetch(
    `${initUrl}/api/v1/forgot-password?mobile=${phoneNumber}`,
    {
      method: 'post',
      body: JSON.stringify(body),
      headers: {'Content-Type': 'application/json'},
    },
  );
  return await result.json();
}

module.exports = {
  sendMobileOTP,
  createAccount,
  generateLoginOTP,
  processLogin,
  processLoginMPIN,
  setLogout,
  setAccountTransactionPin,
  setWebAccountTransactionPin,
  setPersonalDetails,
  sendForgetPasswordOTP,
};
