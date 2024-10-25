/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, {useEffect} from 'react';
import {Node} from 'react';
import {
  Alert,
  Linking,
  PermissionsAndroid,
  StatusBar,
  // SafeAreaView,
  // StatusBar,
  StyleSheet,
  Text,
  // useColorScheme,
  View,
  NativeEventEmitter,
  NativeModules,
  Platform,
} from 'react-native';
import Navigator from './Route/homeStack';
import SplashScreen from 'react-native-splash-screen';
// import {Colors} from 'react-native/Libraries/NewAppScreen';
import {UserInfoProvider} from './contexts/userInfo';
import Toast from 'react-native-toast-message';
import NotificationHandler from './Components/notificationHandler';
import 'react-native-get-random-values';
import {decode, encode} from 'base-64';
import {colors} from './constants/appStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import VersionCheck from 'react-native-version-check';
import {
  checkNotifications,
  requestNotifications,
} from 'react-native-permissions';
import CodePush from 'react-native-code-push';
import getAppConfig from './config/appconfig';
import HyperSdkReact from 'hyper-sdk-react';
import {v4 as uuidv4} from 'uuid';

const codePushOptions = {
  checkFrequency: CodePush.CheckFrequency.ON_APP_RESUME,
  installMode: CodePush.InstallMode.IMMEDIATE,
  // deploymentKey: getAppConfig().codePushKey,
};

const App: () => Node = () => {
  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(NativeModules.HyperSdkReact);
    const eventListener = eventEmitter.addListener(
      'HyperEvent',
      handleHyperEvent,
    );

    return () => {
      eventListener.remove();
    };
  }, []);

  useEffect(() => {
    SplashScreen.hide();
    getLatestVersion();
    initiateJuspay();
    // AsyncStorage.clear();
    checkNotifications().then(({status, settings}) => {
      console.log('checkNotifications<<<<', status, settings);
      requestNotifications(['alert', 'sound']).then(({status, settings}) => {
        console.log('requestNotifications<<<<', status, settings);
        // …
      });
      // …
    });
  }, []);

  useEffect(() => {
    // Prevent CodePush updates from triggering a restart while the app is mounted
    CodePush.disallowRestart();

    // Optional: Log the current CodePush deployment key for debugging purposes
    CodePush.getUpdateMetadata().then(update => {
      if (update) {
        console.log('Current CodePush deployment key:', update.label);
      }
    });
  }, []);
  // const isDarkMode = useColorScheme() === 'dark';

  // const backgroundStyle = {
  //   backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  // };
  if (!global.btoa) {
    global.btoa = encode;
  }

  if (!global.atob) {
    global.atob = decode;
  }

  const getLatestVersion = async () => {
    try {
      const {isNeeded, storeUrl} = await VersionCheck.needUpdate({
        country: 'in',
      });
      if (isNeeded) {
        Alert.alert(
          'New version available',
          'Please update app to new version to continue.',
          [
            {
              text: 'Update Now',
              onPress: () => Linking.openURL(storeUrl),
            },
          ],
          {cancelable: false},
        );
      }
    } catch (error) {
      // crashlytics().recordError(error);
      console.log('checkVersion', error);
    }
  };

  const initiateJuspay = () => {
    const preFetchPayload = {
      service: 'in.juspay.hyperapi',
      payload: {
        clientId: getAppConfig().juspayClientId,
      },
    };

    const initiatePayload = {
      requestId: uuidv4(),
      service: 'in.juspay.hyperpay',
      payload: {
        action: 'initiate',
        merchantId: getAppConfig().juspayMerchantId,
        clientId: getAppConfig().juspayClientId,
        environment: 'production',
      },
    };

    try {
      HyperSdkReact.preFetch(JSON.stringify(preFetchPayload));
      HyperSdkReact.createHyperServices();
      HyperSdkReact.initiate(JSON.stringify(initiatePayload));
    } catch (error) {
      crashlytics().recordError(error);
      console.info(`preFetch error: ${JSON.stringify(error)}`);
    }
  };

  const handleHyperEvent = async resp => {
    var data = JSON.parse(resp);

    var event = data.event || '';
    switch (event) {
      case 'initiate_result':
        var {status} = data?.payload || {};
        if (status === 'success') {
          //handle success
          console.log('Juspay SDK initiated', JSON.stringify(data));
        }
        break;
      default:
        break;
    }
  };

  return (
    <>
      <StatusBar
        barStyle={'light-content'}
        backgroundColor={colors.background}
      />
      <UserInfoProvider>
        <Navigator />
        <NotificationHandler />
      </UserInfoProvider>
      <Toast />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CodePush(codePushOptions)(App);
