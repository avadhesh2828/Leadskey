import React, {useEffect, useState} from 'react';
import {
  View,
  Button,
  Image,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Text,
  StyleSheet,
  Linking,
} from 'react-native';
import {useUserInfo} from '../../contexts/userInfo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors, fontSizes, spacing} from '../../constants/appStyles';
import GlobleStyles from '../../Styles/GlobleStyles';
import PhoneCallButton from '../../Components/button/phoneCallButton';

export default function BuyReqElements(props) {
  const item = props?.item;
  console.log('Props in BuyReqElements', props?.item);
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;

  return (
    <View
      style={[
        GlobleStyles.scrollItem,
        {
          flexDirection: 'row',
          justifyContent: 'space-between',
        },
      ]}>
      <View style={{marginHorizontal: spacing(10), flex: 1}}>
        <Text
          style={{
            color: colors.white,
            fontSize: fontSizes.subtitle1,
            fontWeight: '500',
          }}>
          Project name : {item?.project_name}
        </Text>
        <Text
          style={{
            color: colors.white,
            fontSize: fontSizes.subtitle1,
            fontWeight: '500',
          }}>
          User Name : {item?.inv_name}
        </Text>
        <Text
          style={{
            color: colors.white,
            fontSize: fontSizes.subtitle1,
            fontWeight: '500',
          }}>
          Contact : {item?.mobile}
        </Text>
        <Text
          style={{
            color: colors.white,
            fontSize: fontSizes.subtitle1,
            fontWeight: '500',
          }}>
          Date : {item?.updated_at.split('T')[0]}
        </Text>
        <Text
          style={{
            color: colors.white,
            fontSize: fontSizes.subtitle1,
            fontWeight: '500',
          }}>
          Message : {item?.message}
        </Text>
      </View>
      <View
        style={{
          alignContent: 'center',
          justifyContent: 'center',
        }}>
        <PhoneCallButton
          iconButton={false}
          mobile={item?.mobile}
          style={{marginRight: 0}}>
          <Text
            style={{
              color: colors.white,
              fontSize: fontSizes.subtitle1,
              fontWeight: 'bold',
            }}>
            Call
          </Text>
        </PhoneCallButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cutDiamond: {
    width: 20,
    height: 30,
  },
  cutDiamondTop: {
    width: 30 * 2,
    height: 20,
    backgroundColor: colors.red,
  },
  cutDiamondBottom: {
    width: 0,
    height: 0,
    borderTopWidth: 20,
    borderTopColor: 'red',
    borderLeftColor: 'transparent',
    borderLeftWidth: 30,
    borderRightColor: 'transparent',
    borderRightWidth: 30,
    borderBottomColor: 'transparent',
    borderBottomWidth: 0,
  },
});
