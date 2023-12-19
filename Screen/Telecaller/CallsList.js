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
  SCREEN_WIDTH,
  spacing,
} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Shadow} from 'react-native-shadow-2';
import ConfirmationDialog from '../../Components/confirmationDialog';
import GradientButton from '../../Components/button/gradientButton';
import FeatherIcon from 'react-native-vector-icons/Feather';

export default function CallsList(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View
          style={{
            borderRadius: 10,
            backgroundColor: colors.background2,
            marginVertical: 7,
            width: SCREEN_WIDTH - 20,
            // paddingRight: 15,
            elevation: 5,
            marginHorizontal: 10,
            padding: 15,
          }}>
          <TextBox style={styles.lableText}>Project Name</TextBox>
          <TextBox style={styles.lableText}>Call Date & Time</TextBox>
          <TextBox style={styles.lableText}>Customer Replay (feedback)</TextBox>
          <TextBox style={styles.lableText}>Customer phone number</TextBox>
          <TextBox style={styles.lableText}>Voice Record</TextBox>
        </View>
      </ScrollView>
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
    fontSize: spacing(22),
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
});
