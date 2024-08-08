import React, {useEffect, useState} from 'react';
import {ActivityIndicator} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getData, KEY, storeData} from '../util/storage';
// import AxiosInstance from '../api/axiosInstance';
// import {getProfile, logout as logoutApi} from '../api/apifunction';
import AxiosService from '../api/AxiosService';
import {setLogout} from '../api/auth';
import FullScreenLoader from '../Components/loader/fullScreenLoader';
const UserInfoContext = React.createContext(null);
import NetInfo, {useNetInfo} from '@react-native-community/netinfo';

const UserInfoProvider = props => {
  const [isSignIn, setIsSignIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({});
  const [currentStatus, setCurrentStatus] = useState(null);
  const [fcmToken, setFacmToken] = useState('device_id');
  const netInfo = useNetInfo();

  const [isRecording, setIsRecording] = useState(false);
  const [callRecording, setCallRecording] = useState({});

  useEffect(() => {
    // AxiosInstance.addBaseUrlToAxiosInstance();
    checkLogin();
  }, []);

  // useEffect(() => {
  //   if (isSignIn) {
  //     fetchUserProfile();
  //   }
  // }, [isSignIn]);

  useEffect(() => {
    console.log('asssssssss', netInfo);
    // if(netInfo.isConnected !== null && netInfo.isConnected)
    // {
    //   console.log("Your are connected");
    // }
    // else  if(netInfo.isConnected !== null && netInfo.isConnected === false)
    // {
    //   console.log("Please connect to internet");
    // }
  }, [netInfo.isConnected]);

  useEffect(() => {
    checkRecording();
  }, []);

  const checkRecording = async () => {
    const isRecord = await getData(KEY.ISRECORDING);

    setIsRecording(!!isRecord);

    const recordData = await getData(KEY.CALL_RECORDING);
    if (recordData) {
      const parsedRecord = JSON.parse(recordData);
      setCallRecording(parsedRecord);
    }
  };
  onLogin;

  const onCall = data => {
    setIsRecording(true);
    setCallRecording(data);
    storeRecording(data);
  };

  const storeRecording = data => {
    storeData(KEY.ISRECORDING, 'true');
    storeData(KEY.CALL_RECORDING, JSON.stringify(data));
  };

  const onUploaded = () => {
    setIsRecording(false);
    setCallRecording({});
    storeData(KEY.ISRECORDING, '');
    storeData(KEY.CALL_RECORDING, {});
  };

  const checkLogin = async () => {
    const token = await getData(KEY.TOKEN);
    console.log('UserInfo checkLogin token', token);
    const loggedin = await getData(KEY.ISLOGGEDIN);
    console.log('loddedin', loggedin);
    AxiosService.setAuthorizationToken(token);
    setIsSignIn(!!token);
    setLoading(false);
    console.log('setLoading');

    const userData = await getData(KEY.USERDATA);
    if (userData && token) {
      const parsedData = JSON.parse(userData);
      updateUserData(parsedData);
    }
  };

  const updateUserData = data => {
    setUser(data);
    storeLocalData(data);
  };

  // const fetchUserProfile = () => {
  //   getProfile().then(res => {
  //     const data = res.responseData || {};
  //     setUser(data);
  //     storeLocalData(data);
  //   });
  // };

  const onLogin = data => {
    console.log('userInfo onLogin', data);
    storeData(KEY.ISLOGGEDIN, 'true');
    AxiosService.setAuthorizationToken(data.api_token);
    updateUserData(data);
    setIsSignIn(true);
  };

  const storeLocalData = data => {
    console.log('userInfo storeLocalData', data);
    storeData(KEY.USERDATA, JSON.stringify(data));
    if (data.api_token) {
      console.log('userInfo storeLocalData if condition ', data);
      storeData(KEY.TOKEN, data.api_token);
    }
  };

  console.log('jadugar fcmtoken', fcmToken);
  const logout = async () => {
    setLogout();
    setIsSignIn(false);
    AsyncStorage.clear();
    AxiosService.resetAuthorizationToken();
  };

  const values = {
    isSignIn,
    setIsSignIn,
    logout,
    onLogin,
    user,
    updateUserData,
    currentStatus,
    setCurrentStatus,
    fcmToken,
    setFacmToken,
    netInfo,
    isRecording,
    callRecording,
    onUploaded,
    onCall,
  };

  console.log('UserInfo Render', {user});

  return (
    <UserInfoContext.Provider value={{...values}} {...props}>
      {loading ? <FullScreenLoader /> : props.children}
    </UserInfoContext.Provider>
  );
};

const useUserInfo = () => React.useContext(UserInfoContext);

export default UserInfoContext;
export {UserInfoProvider, useUserInfo};
