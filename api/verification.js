import axios from 'axios';

export const authTokenForBankDetailsVerification = async body => {
  const response = await axios.post(
    'https://payout-gamma.cashfree.com/payout/v1/authorize',
    {},
    {
      headers: {
        'X-Client-Id': 'CF31873CJ6GV2I9L5RH47KC9LMG',
        'X-Client-Secret': '6b44017bef2b202cfd9184564ebbf1a72da8ad3e',
      },
    },
  );
  console.log('response', response);
  return response;
};

export const authTokenVerifyForBankDetailsVerification =
  async bankAuthToken => {
    const response = await axios.get(
      'https://payout-api.cashfree.com/payout/v1/verifyToken',
      {
        headers: {
          Authorization: `Bearer ${bankAuthToken}`,
        },
      },
    );
    console.log('response', response);
    return response;
  };

export const verifyBankDetails = async (body, bankAuthToken) => {
  const response = await axios.get(
    'https://payout-api.cashfree.com/payout/v1.2/validation/bankDetails',
    {
      params: {
        nameAtBank: body?.name,
        // phone: body?.phone,
        // name: body?.name,
        bankAccount: body?.bankAccount,
        ifsc: body?.ifsc,
      },
      headers: {
        Authorization: `Bearer ${bankAuthToken}`,
      },
    },
  );
  console.log('response', response);
  return response;
};

export const verifyPAN = async pan => {
  const response = await axios.post(
    'https://sandbox.cashfree.com/verification/pan',
    {
      pan: pan,
    },
    {
      headers: {
        'x-client-id': 'CF31873CJ6GV2I9L5RH47KC9LMG',
        'x-client-secret': '6b44017bef2b202cfd9184564ebbf1a72da8ad3e',
        'Content-Type': 'application/json',
      },
    },
  );
  console.log('response', response);
  return response;
};

export const verifyAadhaarSendOTP = async aadhaar_number => {
  const response = await axios.post(
    'https://api.cashfree.com/verification/offline-aadhaar/otp',
    {
      aadhaar_number: aadhaar_number,
    },
    {
      headers: {
        'x-client-id': 'CF76444CKF6BEOLL7S7BSLRUF60',
        'x-client-secret': '746231dc520dca47c85485e37d3f5012b15f2eb4',
        'Content-Type': 'application/json',
        'x-cf-signature': `MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA8bUDEKEvAStFxrWutM6wZXLgCniqZvpki16ddFyH+Hd2mXyrSXwVgLlH3nrw5CNIzyGGe31T1oKSzDSbtSag7otWWo+SIw8qvh00bXNy+xz7afmEB4kiamEwd5L7OIeYIwOKb0e908ywcL87QJYkI490bWXLjm38yg88dhIQ9HaPjGpe+KKpxce0FbhjKMyWDfmUh6fl+6NaV/gGnaeR/tXygrL6wHxq1XTg9qFbdk0oHn2eHG8rng2UHtCHPART8vnwrANI+Rfhq0rv/W7mMhCqfntq7MHYFFbZsWHcDXfOeiQjeg3b0bnygLpe0Yd+WzFj5MMj3l+r+O+doe/7bQIDAQAB`,
      },
    },
  );

  console.log('response', response);
  return response;
};

export const verifyAadhaarSubmitOTP = async (otp, ref_id) => {
  const response = await axios.post(
    'https://api.cashfree.com/verification/offline-aadhaar/verify',
    {
      otp: otp,
      ref_id: ref_id,
    },
    {
      headers: {
        'x-client-id': 'CF76444CKF6BEOLL7S7BSLRUF60',
        'x-client-secret': '746231dc520dca47c85485e37d3f5012b15f2eb4',
        'Content-Type': 'application/json',
      },
    },
  );

  console.log('response', response);
  return response;
};
