import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Share,
  Linking,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SettingsCell from '../Components/SettingsCell';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../Components/TabBar';
import {useUserInfo} from '../contexts/userInfo';
import TextBox from '../Components/textBox';
import ConfirmationDialog from '../Components/confirmationDialog';
import {colors} from '../constants/appStyles';
import getAppConfig from '../config/appconfig';
import onPressTabNavigation from '../util/navigation';

export default function Profile(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  //Change GOOGLE_PACKAGE_NAME and APPLE_STORE_ID
  const GOOGLE_PACKAGE_NAME = 'agrawal.trial.yourfeedback';
  const APPLE_STORE_ID = 'id284882215';

  const [showDialog, setShowDialog] = React.useState(false);
  const {logout, user} = useUserInfo();
  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
  }
  function onHome2Press() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home2'})],
      }),
    );
  }
  function onWalletPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Wallet'})],
      }),
    );
  }
  function onSaveEarnPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'SaveEarn'})],
      }),
    );
  }
  function onProjectsPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Projects'})],
      }),
    );
  }

  function onPressPersonalDetails() {
    props.navigation.navigate('PersonalDetails', {});
  }
  function onPressKYC() {
    props.navigation.navigate('IDProofs', {});
  }
  function onPressBankDetails() {
    props.navigation.navigate('BankDetails', {});
  }

  function onPressChangeMPIN() {
    props.navigation.navigate('ForgetMpin', {});
  }
  function onPressChangePassword() {
    props.navigation.navigate('ForgetPassword', {});
  }

  function onPressAbout() {
    props.navigation.navigate('AboutUs', {});
  }

  function onPressTerms() {
    Linking.openURL(`${siteBaseUrl}/terms`).catch(err =>
      alert('Please check for Google Play Store'),
    );
  }

  const onShare = async () => {
    try {
      const result = await Share.share({
        message:
          'I recently tried myleadskey.com & highly recommend it! You will get leads easily in real estate industry and more.  Try it out : bit.ly/LeadsKy',
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const openStore = () => {
    //This is the main trick
    if (Platform.OS != 'ios') {
      Linking.openURL(`market://details?id=${GOOGLE_PACKAGE_NAME}`).catch(err =>
        alert('Please check for Google Play Store'),
      );
    } else {
      Linking.openURL(
        `itms://itunes.apple.com/in/app/apple-store/${APPLE_STORE_ID}`,
      ).catch(err => alert('Please check for the App Store'));
    }
  };

  function onPressLogout() {
    setShowDialog(true);
  }

  function onProfilePress() {}
  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View style={{flex: 1, alignItems: 'center', width: '100%'}}>
          <View
            style={{
              justifyContent: 'center',
              alignContent: 'center',
              width: 100,
              height: 100,
              // borderRadius: 100,
              overflow: 'hidden',
              // elevation: 5,
            }}>
            <Image
              style={{
                width: 80,
                height: 80,
                resizeMode: 'center',
                alignSelf: 'center',
              }}
              source={require('../assets/logo.png')}
            />
          </View>
          <View style={{alignItems: 'center'}}>
            <TextBox
              style={{
                fontSize: 20,
                marginTop: 5,
                fontWeight: 'bold',
                color: colors.white,
              }}>
              {user.name}
            </TextBox>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-evenly',
                marginTop: 5,
              }}>
              <TextBox
                style={{
                  color: '#3399ff',
                  fontStyle: 'italic',
                  marginRight: 5,
                }}>
                KYC Verified
              </TextBox>
              <Ionicons name="md-shield-checkmark" size={20} color="#3399ff" />
            </View>
          </View>
          <SettingsCell
            style={{
              marginTop: 30,
              borderTopWidth: 0.6,
              borderTopColor: '#9c9c9c',
            }}
            title="Personal Details"
            onPress={onPressPersonalDetails}
          />
          <SettingsCell title={'KYC & ID Proofs'} onPress={onPressKYC} />
          <SettingsCell title={'Change MPIN'} onPress={onPressChangeMPIN} />
          <SettingsCell title={'Bank Details'} onPress={onPressBankDetails} />
          <SettingsCell
            title={'Change Login Password'}
            onPress={onPressChangePassword}
          />
          {/* <SettingsCell title={'About'} onPress={onPressAbout} /> */}
          <SettingsCell title={'Terms & Conditions'} onPress={onPressTerms} />
          <SettingsCell title={'Support'} />
          <SettingsCell title={'Share'} onPress={onShare} />
          <SettingsCell title={'Rate us'} onPress={openStore} />
          <SettingsCell title={'Logout'} red onPress={onPressLogout} />
        </View>
      </ScrollView>
      <ConfirmationDialog
        visible={showDialog}
        onRequestClose={() => setShowDialog(false)}
        title="Are you sure to logout?"
        onConfirm={() => {
          setShowDialog(false);
          logout();
        }}
      />
      <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="profile"
          onHomePress={() => onPressTabNavigation(props.navigation, 'Home')}
          // onProfilePress={()=>onPressTabNavigation(props.navigation,'Profile')}
          onWalletPress={() => onPressTabNavigation(props.navigation, 'Wallet')}
          onhelpPress={() =>
            onPressTabNavigation(props.navigation, 'Dashboard')
          }
          onAddPropertyPress={() =>
            onPressTabNavigation(props.navigation, 'AddProperty')
          }
        />
      </View>
    </View>
  );
}
