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
  StatusBar,
  // SafeAreaView,
  // StatusBar,
  StyleSheet,
  Text,
  // useColorScheme,
  View,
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

const App: () => Node = () => {
  useEffect(() => {
    SplashScreen.hide();
    getLatestVersion();
    // AsyncStorage.clear();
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

  return (
    <>
      {/* <View style={{backgroundColor: 'red',flex:1}}>
        <Text>HELLO</Text>
      </View> */}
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

export default App;
