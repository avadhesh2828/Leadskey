import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {colors, SCREEN_WIDTH, spacing} from '../constants/appStyles';
import onPressTabNavigation from '../util/navigation';
import {getPropertyPrice} from '../api/auth';
import {StyleSheet} from 'react-native';
import {Image} from 'react-native';
import Loader from './loader';
import getAppConfig from '../config/appconfig';

export default function RealEstateAgenstItem(props) {
  const {item, phone, mpin} = props;
  console.log('item', item);
  return (
    <TouchableOpacity
      style={{
        flexDirection: 'column',
        // justifyContent: 'space-between',
        marginHorizontal: spacing(10),

        width: spacing(100),
      }}
      onPress={() => props.navigation.navigate('RealEstateAgents')}>
      <Image
        style={{
          width: '100%',
          height: spacing(120),
          borderRadius: 10,
          backgroundColor: 'white',
        }}
        // resizeMode="contain"
        source={
          item?.auth_agent_photo
            ? {
                uri: `https://myleadskey.com/public/authagentPhotos/${item?.auth_agent_photo}`,
              }
            : require('../assets/icon_images/userProfile.png')
        }
      />

      <Text style={[styles.realstateText, {marginTop: 10}]} numberOfLines={2}>
        {item?.inv_name}
      </Text>
      {/* 
      <Text
        style={[styles.realstateText, {marginTop: 10, width: spacing(200)}]}
        numberOfLines={1}>
        {item?.company_name}
      </Text> */}
      {/* <Text style={styles.hurryText} numberOfLines={2}>
      {item?.company_name}
    </Text> */}

      <Text style={[styles.hurryText, {width: '100%'}]} numberOfLines={3}>
        {item?.city_name + ', ' + item?.state_name}
      </Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  lableText: {
    fontSize: 10,
    color: colors.white,
  },
  priceText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },
  tochLabel: {
    color: colors.primaryLight,
    fontSize: 14,
    fontWeight: '300',
    textAlign: 'center',
  },
  telecallerText: {
    fontSize: 18,
    color: colors.primaryLight,

    fontWeight: '400',
    width: '90%',
    paddingLeft: 10,
  },
  languageTab: {
    backgroundColor: colors.background,
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 6,

    // height: 50,

    borderColor: colors.background3,
    borderWidth: 1,
    shadowColor: colors.black,
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  realstateText: {
    fontSize: 16,
    color: colors.black,

    fontWeight: '500',
  },
  hurryText: {
    fontSize: 14,
    color: colors.background3,

    fontWeight: '400',
  },
});
