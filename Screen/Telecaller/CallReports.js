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
import TabBar from '../../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_WIDTH,
  spacing,
} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Shadow} from 'react-native-shadow-2';
import ConfirmationDialog from '../../Components/confirmationDialog';
import GradientButton from '../../Components/button/gradientButton';
import FeatherIcon from 'react-native-vector-icons/Feather';

export default function CallReports(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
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
  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View style={{flexDirection: 'row'}}>
          <View
            style={{
              justifyContent: 'center',
              alignContent: 'center',
              width: 80,
              height: 80,
              // borderRadius: 100,
              overflow: 'hidden',
              // elevation: 5,
              //   borderWidth: 1,
              borderRadius: 50,
              margin: 5,
            }}>
            <Image
              style={{
                width: 80,
                height: 80,
                resizeMode: 'center',
                alignSelf: 'center',
              }}
              source={require('../../assets/abdu.jpg')}
            />
          </View>
          <View style={{justifyContent: 'center', marginLeft: spacing(10)}}>
            <Text
              style={{
                fontSize: spacing(34),
                color: colors.white,
              }}>
              Abdu
            </Text>
          </View>
          {/* <TouchableOpacity
            style={{
              alignItems: 'flex-end',
              justifyContent: 'center',
              flex: 1,
              paddingRight: '5%',
            }}
            // onPress={props.onPress}
          >
            <View
              style={{
                borderWidth: 1,
                borderColor: colors.white,
                borderRadius: spacing(10),
                // flexDirection: 'row',
                paddingVertical: spacing(5),
                paddingHorizontal: spacing(10),
                alignItems: 'center',
              }}>
              <Text style={{color: colors.white, fontWeight: 'bold'}}>
                Repeat
              </Text>
            </View>
          </TouchableOpacity> */}
        </View>
        <View style={{flexDirection: 'row'}}>
          <View
            style={{
              flex: 5,
              // alignItems: 'center',
              // marginBottom: 15,
              // marginTop: 20,
              marginLeft: spacing(25),
            }}>
            <TextBox style={styles.lableText}>Project Name </TextBox>
            <TextBox style={styles.lableText}>Call Date & Time </TextBox>
            <TextBox style={styles.lableText}>
              Customer Replay (Feedback)
            </TextBox>
            <TextBox style={styles.lableText}>Customer Phone Number </TextBox>
            <TextBox style={styles.lableText}>Voice Record </TextBox>
          </View>
          {/* <View
            style={{
              flex: 1,
              // alignItems: 'center',
              // marginBottom: 15,
              // marginTop: 20,
              // marginLeft: 15,
            }}>
            <TextBox style={styles.lableText}> : </TextBox>
            <TextBox style={styles.lableText}> : </TextBox>
            <TextBox style={styles.lableText}> : </TextBox>
            <TextBox style={styles.lableText}> : </TextBox>
          </View> */}
          {/* <View
            style={{
              flex: 5,
              // alignItems: 'center',
              // marginBottom: 15,
              // marginTop: 20,
              // marginLeft: 15,
            }}>
            <TextBox style={styles.lableText}>Graduate </TextBox>
            <TextBox style={styles.lableText}>30 yrs </TextBox>
            <TextBox style={styles.lableText}>5 yrs </TextBox>
            <TextBox style={styles.lableText}>Real Estate </TextBox>
          </View> */}
        </View>

        <View
          style={{
            marginHorizontal: '15%',
            marginVertical: 10,
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}>
          <GradientButton
            style={{alignItems: 'center', justifyContent: 'center'}}
            onPress={() => {
              setTitle('Your Request will be reviewed by admin');
              setShowDialog(true);
            }}>
            <Text
              style={{
                color: 'white',
                fontWeight: 'bold',
                textAlign: 'center',
              }}>
              {'   '}Dispute{'   '}
            </Text>
          </GradientButton>
          <GradientButton
            style={{alignItems: 'center', justifyContent: 'center'}}
            onPress={() => {
              setTitle('Thanks for update');
              setShowDialog(true);
            }}>
            <Text
              style={{
                color: 'white',
                fontWeight: 'bold',
                textAlign: 'center',
              }}>
              {'   '}Accept{'   '}
            </Text>
          </GradientButton>
        </View>
      </ScrollView>
      {/* <View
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
      </View> */}
      <ConfirmationDialog
        visible={showDialog}
        confirmText="OK"
        hideCancel={true}
        onRequestClose={() => setShowDialog(false)}
        title={title}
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
    fontSize: spacing(20),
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
