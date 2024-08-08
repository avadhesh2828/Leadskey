import axios from '../api/AxiosService';

export const postAnAdvertisement = async (body, formData) => {
  const result = await axios.post(
    `/api/v1/user-add-bannerad?mobile=${body?.mobile}&mpin=${body?.mpin}&publisher_id=${body?.publisher_id}&banner_page=${body?.banner_page}&banner_link=${body?.banner_link}&executive_id=${body?.executive_id}`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );
  console.log('response', result);
  return result;
};

export const getExecutiveAdsList = async body => {
  const result = await axios.post(`/api/v1/user-get-user-ads`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getAdsDetails = async body => {
  const result = await axios.post(`/api/v1/user-get-banner-ad`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateBannerAds = async (body, formData) => {
  const result = await axios.post(
    `/api/v1/user-update-banner-ad?mobile=${body?.mobile}&mpin=${body?.mpin}&publisher_id=${body?.publisher_id}&banner_page=${body?.banner_page}&banner_link=${body?.banner_link}&banner_id=${body?.banner_id}`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );
  console.log('response', result);
  return result;
};
export const getBannerAdPackages = async body => {
  const result = await axios.post(`/api/v1/user-get-banner-ad-packages`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const bannerAdPaymentInit = async body => {
  const result = await axios.post(`/api/v1/user-banner-ad-payment-init`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateBannerAdPayment = async body => {
  const result = await axios.post(
    `/api/v1/user-update-banner-ad-payment`,
    body,
  );

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};
