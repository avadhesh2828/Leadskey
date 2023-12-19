/* eslint-disable prettier/prettier */
import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEY = {
  ISLOGGEDIN: 'ISLOGGEDIN',
  USERDATA: 'USERDATA',
  TOKEN: 'TOKEN',
  ISRECORDING: 'ISRECORDING',
  CALL_RECORDING: 'CALL_RECORDING',
  ISCALLING: 'ISCALLING',
  CUSTOMER_NUMBER: 'CUSTOMER_NUMBER',
};
export const storeData = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
    console.warn('KEY: ' + key + ' VALUE:' + value);
  } catch (e) {
    console.warn('ERROR_SAVING_DATA: ' + e);
  }
};
export const getData = async key => {
  try {
    const val = await AsyncStorage.getItem(key);
    console.warn('KEY: ' + key + ' VALUE: ' + val);
    return val != null ? val : null;
  } catch (e) {
    console.warn('ERROR_GETTING_DATA: ' + e);
  }
};

export const remove = async key => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.warn('ERROR_GETTING_DATA: ' + e);
  }
};
