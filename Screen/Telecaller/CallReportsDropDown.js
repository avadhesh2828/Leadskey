import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import TabBar from '../../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';
import {
  colors,
  HORIZONTAL_SPACE,
  isIos,
  SCREEN_WIDTH,
  spacing,
} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Shadow} from 'react-native-shadow-2';
import ConfirmationDialog from '../../Components/confirmationDialog';
import GradientButton from '../../Components/button/gradientButton';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {Dropdown} from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';

export default function CallReportsDropDown(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showDialog, setShowDialog] = React.useState(false);
  const [call, setCall] = useState(null);
  const CallList = [
    {label: '7891402536 ', value: '7891402536'},
    {label: '7891402537', value: '7891402537'},
    {label: '7891402538', value: '7891402538'},
    {label: '7891402539', value: '7891402539'},
    {label: '7891402540', value: '7891402540'},
  ];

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
      <View style={{flex: 1, width: '100%'}}>
        <View
          style={{
            justifyContent: 'center',
            alignContent: 'center',
            marginTop: spacing(50),
            marginVertical: spacing(10),
            marginHorizontal: '10%',
            flex: 1,
          }}>
          {/* <TextInput
            style={styles.TextInputStyle}
            keyboardType="name-phone-pad"
            value={phoneNumber}
            placeholderTextColor="#aba9a9"
            editable={false}
            onChangeText={text => {
              setPhoneNumber(text);
            }}
            placeholder={'Drop Down'}></TextInput> */}
          <Dropdown
            style={styles.dropdown}
            containerStyle={{
              backgroundColor: colors.background3,
            }}
            itemTextStyle={{color: colors.background}}
            activeColor={colors.gray}
            placeholderStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            inputSearchStyle={{color: colors.background}}
            iconStyle={styles.iconStyle}
            data={CallList}
            // search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder="Select Call"
            searchPlaceholder="Search..."
            value={call}
            onChange={item => {
              setCall(CallList.value);
            }}
            renderLeftIcon={() => (
              <AntDesign
                style={styles.icon}
                color="black"
                name="Safety"
                size={20}
              />
            )}
          />
          <View
            style={{
              // marginHorizontal: '20%',
              marginVertical: 10,
              justifyContent: 'space-around',
              flexDirection: 'row',
            }}>
            <GradientButton
              style={{alignItems: 'center', justifyContent: 'center'}}
              onPress={() => props.navigation.navigate('CallReports')}>
              <Text
                style={{
                  color: 'white',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                {'   '}Send{'   '}
              </Text>
            </GradientButton>
          </View>
        </View>
      </View>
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
  TextInputStyle: {
    borderRadius: 10,
    borderColor: '#ced4da',
    // width:width-30,
    borderWidth: 1,
    marginLeft: 5,
    marginRight: 5,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: colors.white,
  },
  dropdown: {
    height: 50,
    backgroundColor: 'transparent',
    // backgroundColor: colors.red,
    borderColor: '#ced4da',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: isIos ? 10 : undefined,
    marginLeft: 5,
    marginRight: 5,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  placeholderStyle: {
    fontSize: 16,
    color: colors.gray,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: colors.white,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    backgroundColor: colors.background3,
  },
  icon: {
    marginRight: 5,
    color: colors.gray2,
  },
  selectedStyle: {
    borderRadius: 12,
  },
});
