import axios from 'axios';

export const addProductsDetails = async body => {
  const result = await axios.post(`https://api.juspay.in/session`, body);

  // let response = JSON.parse(JSON.stringify(result?.data));
  console.log('response', result);
  return result;
};

export const sessionAPI = async body => {
  const result = await axios.post(`https://api.juspay.in/session`, body, {
    headers: {
      Authorization: `Basic M0NDREEwRUZGNUQ0RkVBQTI5MkREODhERjc0RDc5Og==`,
      'Content-Type': 'application/json',
      'x-merchantid': 'varini',
    },
  });
  console.log(result);
  return result;
};

export const orderAPI = async orderId => {
  const result = await axios.get(`https://api.juspay.in/orders/${orderId}`, {
    headers: {
      Authorization: `Basic M0NDREEwRUZGNUQ0RkVBQTI5MkREODhERjc0RDc5Og==`,
      'Content-Type': 'application/json',
      'x-merchantid': 'varini',
    },
  });
  console.log(result);
  return result;
};

export const refundAPI = async (body, orderId) => {
  const result = await axios.post(
    `https://api.juspay.in/orders/${orderId}/refunds`,
    body,
    {
      headers: {
        Authorization: `Basic M0NDREEwRUZGNUQ0RkVBQTI5MkREODhERjc0RDc5Og==`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'x-merchantid': 'varini',
      },
    },
  );
  console.log(result);
  return result;
};
