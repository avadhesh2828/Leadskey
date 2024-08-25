import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import TabBar from '../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../Components/textBox';
import {useUserInfo} from '../contexts/userInfo';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_WIDTH,
  spacing,
} from '../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Shadow} from 'react-native-shadow-2';
import ConfirmationDialog from '../Components/confirmationDialog';

export default function Home2(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [showDialog, setShowDialog] = React.useState(false);

  const onPressInvest = () => {
    props.navigation.navigate('Invest');
  };
  function onPressWallet() {
    props.navigation.navigate('Wallet');
  }

  function onPressProject() {
    props.navigation.navigate('MyProjects');
  }

  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
  }

  function onHome2Press() {}
  function onWalletPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'AddProducts'})],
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
  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            marginBottom: 15,
            marginTop: 20,
          }}>
          <View style={styles.itemContainer}>
            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                }}>
                <TextBox style={styles.lableText}>Publish</TextBox>
                <Image
                  style={styles.imageStyle}
                  // resizeMode='stretch'
                  source={require('../assets/icon_images/icon04.png')}
                />
                <TextBox style={styles.sublabelText}>Projects & Ideas</TextBox>
              </TouchableOpacity>
            </Shadow>

            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                }}>
                <TextBox style={styles.lableText}>Post In</TextBox>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../assets/icon_images/icon06.png')}
                />
                <TextBox style={styles.sublabelText}>Real Estate</TextBox>
              </TouchableOpacity>
            </Shadow>

            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                }}>
                <TextBox style={styles.lableText}>My</TextBox>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../assets/icon_images/icon04.png')}
                />
                <TextBox style={styles.sublabelText}>Posted Projects</TextBox>
              </TouchableOpacity>
            </Shadow>
          </View>
          <View style={styles.itemContainer}>
            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                }}>
                <TextBox style={styles.lableText}>Project</TextBox>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../assets/icon_images/icon16.png')}
                />
                <TextBox style={styles.sublabelText}>Settings</TextBox>
              </TouchableOpacity>
            </Shadow>

            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                  // props.navigation.navigate("ProfileExpert");
                }}>
                <TextBox style={styles.lableText}>Join as</TextBox>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../assets/icon_images/icon13.png')}
                />
                <TextBox style={styles.sublabelText}>Profile Expert</TextBox>
              </TouchableOpacity>
            </Shadow>

            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                }}>
                <TextBox style={styles.lableText}>Join on</TextBox>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../assets/icon_images/icon14.png')}
                />
                <TextBox style={styles.sublabelText}>TRIG Board</TextBox>
              </TouchableOpacity>
            </Shadow>
          </View>
          <View style={styles.itemContainer}>
            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                }}>
                <TextBox style={styles.lableText}>Join as an</TextBox>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../assets/icon_images/icon12.png')}
                />
                <TextBox style={styles.sublabelText}>Advisor</TextBox>
              </TouchableOpacity>
            </Shadow>

            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                }}>
                <TextBox style={styles.lableText}>My Leads</TextBox>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../assets/icon_images/icon17.png')}
                />
                <TextBox style={styles.sublabelText}>Sent & Recieved</TextBox>
              </TouchableOpacity>
            </Shadow>

            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                }}>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../assets/icon_images/icon01.png')}
                />
                <TextBox style={styles.sublabelText}>Invested</TextBox>
              </TouchableOpacity>
            </Shadow>
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="home2"
          onHomePress={onHomePress}
          onHome2Press={onHome2Press}
          onWalletPress={onWalletPress}
          onProjectsPress={onProjectsPress}
        />
      </View>
      <ConfirmationDialog
        visible={showDialog}
        confirmText="OK"
        hideCancel={true}
        onRequestClose={() => setShowDialog(false)}
        title="This feature will be updated soon ."
        onConfirm={() => {
          setShowDialog(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    margin: 10,
    width: SCREEN_WIDTH - 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginTop: 20,
  },
  touchStyle: {
    borderRadius: 15,
    backgroundColor: colors.background,
    elevation: 8,
    width: (SCREEN_WIDTH - 100) / 3,
    height: (SCREEN_WIDTH - 100) / 3,
    // paddingHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lableText: {
    color: colors.white,
    fontSize: 12,
    marginVertical: 5,
  },
  sublabelText: {
    color: colors.white,
    fontSize: 10,
    marginTop: 5,
  },
  imageStyle: {
    width: 25,
    height: 25,
  },
});
