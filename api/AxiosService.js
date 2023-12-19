// import { openUnAuthorizedDialog } from '@contexts/unAuthorizedDialog';
import axios from 'axios';
import getAppConfig from '../config/appconfig';

axios.defaults.baseURL = getAppConfig().siteBaseUrl;
// 'https://traoinvestor.com';

axios.interceptors.response.use(
  function (response) {
    console.log('axios interceptor response', {response});
    return response;
  },
  function (error) {
    console.log('axios interceptor response error', {
      error,
    });
    // const statusCode = error?.response?.status;
    // if (statusCode === STATUS_CODES.UNAUTHORIZED) {
    //   openUnAuthorizedDialog();
    // }
    return Promise.reject(error);
  },
);

axios.interceptors.request.use(
  function (request) {
    console.log('axios interceptor request', {request});
    return request;
  },
  function (error) {
    console.log('axios interceptor request error', {error});
    return Promise.reject(error);
  },
);

const AxiosService = function () {
  let Authorization = null;

  function addHeaders(userConfig) {
    const {params, headers = {}, ...restConfigs} = userConfig;
    let globalHeaders = {};

    if (Authorization) {
      globalHeaders.Authorization = `Bearer ${Authorization}`;
    }

    const {...restParams} = params || {};
    return {
      ...restConfigs,
      headers: {
        ...globalHeaders,
        ...headers,
      },
      params: {
        ...restParams,
      },
    };
  }

  function getAuthorizationToken() {
    return Authorization;
  }

  function setAuthorizationToken(token) {
    Authorization = token;
  }

  function resetAuthorizationToken() {
    Authorization = null;
  }

  function get(endPoint, userConfig = {}) {
    return axios.get(endPoint, addHeaders(userConfig));
  }

  function post(endPoint, params = {}, userConfig = {}) {
    return axios.post(endPoint, params, addHeaders(userConfig));
  }

  function put(endPoint, params = {}, userConfig = {}) {
    return axios.put(endPoint, params, addHeaders(userConfig));
  }

  function remove(endPoint, params = {}, userConfig = {}) {
    return axios.delete(endPoint, addHeaders(userConfig));
  }

  return {
    getAuthorizationToken,
    setAuthorizationToken,
    resetAuthorizationToken,
    get,
    post,
    put,
    remove,
  };
};

export default AxiosService();
