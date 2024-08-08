import axios from '../api/AxiosService';

export const addProductsDetails = async body => {
  const result = await axios.post(`/api/v1/add-product1`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getProductsCategories = async body => {
  const result = await axios.post(`/api/v1/get-categories`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateProductsFAQDetails = async body => {
  const result = await axios.post(`/api/v1/update-product2`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getProductsDetails = async body => {
  const result = await axios.post(`/api/v1/get-all-products`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateProductsImages = async (body, imageData) => {
  try {
    const result = await axios.post(
      `/api/v1/update-product3?mobile=${body.mobile}&mpin=${body.mpin}&product_id=${body.product_id}`,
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

export const getProductsDetailsById = async body => {
  const result = await axios.post(`/api/v1/get-product-details`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateProductsDetails = async body => {
  const result = await axios.post(`/api/v1/update-product1`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const getProductsPackagesList = async body => {
  const result = await axios.post(`/api/v1/get-product-price-list`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const productsPaymentInit = async body => {
  const result = await axios.post(
    `/api/v1/product-subscription-payment-init`,
    body,
  );

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateProductsPayment = async body => {
  const result = await axios.post(`/api/v1/product-subscription-payment`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const updateZeroProductsPayment = async body => {
  const result = await axios.post(`/api/v1/product-zeropayment`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};
