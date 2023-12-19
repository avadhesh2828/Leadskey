import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import {NavigationActions, StackActions} from 'react-navigation';

import Header from '../Components/Header';

import {useUserInfo} from '../contexts/userInfo';
import {colors, SCREEN_WIDTH, spacing} from '../constants/appStyles';
import HeaderProperty from '../Components/HeaderProperty';

const realestateProperty = [
  {
    name: 'Vasavi Signature',
    path: require('../assets/icon_images/property1.png'),
    price: '₹ 1.4 Cr - 2.6 Cr',
    propertyOwner: 'Vasavi Group',
    address: 'Hitech City,Hyderabad',
  },
  {
    name: 'Vasavi ',
    path: require('../assets/icon_images/property3.png'),
    price: '₹ 1.4 Cr - 2.6 Cr',
    propertyOwner: 'Vasavi Group',
    address: 'Hitech City,Hyderabad',
  },
  {
    name: 'Vasavi Signature',
    path: require('../assets/icon_images/property3.png'),
    price: '₹ 1.4 Cr - 2.6 Cr',
    propertyOwner: 'Vasavi Group',
    address: 'Hitech City,Hyderabad',
  },
];

export default function PublisherProperty(props) {
  function onPressNavigation(screenName) {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: screenName})],
      }),
    );
  }

  return (
    <>
      <View
        style={{
          flex: 1,
          width: '100%',
          backgroundColor: colors.background,
          marginTop: -30,
        }}>
        <HeaderProperty {...props} title={'Publisher'} isHome={true}/>
        <ScrollView
          style={{
            flex: 1,
            width: '100%',

            // alignItems: 'center',
            // justifyContent: 'center',
          }}>
          <View
            style={{
              // width: '100%',
              // height: '70%',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 20,
              marginTop: '50%',
            }}>
            <Text style={[styles.realstateText, {width: '80%', fontSize: 20}]}>
              To access publisher navigation screen list one property / product
              atleast{' '}
            </Text>

            <TouchableOpacity
              style={{
                width: '80%',
                borderRadius: 10,
                backgroundColor: colors.background3,
                // borderWidth: 2,
                paddingVertical: 10,
                paddingHorizontal: spacing(15),
                marginTop: spacing(20),
              }}
              onPress={() => onPressNavigation('AddProperty')}>
              <Text style={styles.realstateText}>List Property</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: '80%',
                borderRadius: 10,
                backgroundColor: colors.background3,
                marginTop: spacing(10),
                paddingVertical: 10,
                paddingHorizontal: spacing(15),
                marginTop: spacing(20),
              }}
              // onPress={() => onPressNavigation('AddProperty')}
            >
              <Text style={styles.realstateText}>List Product</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </>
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
    fontSize: 20,
    fontWeight: '300',
    textAlign: 'center',
  },
  telecallerTest: {
    fontSize: 25,
    color: colors.primaryLight,

    fontWeight: '300',
    width: '90%',
    paddingLeft: 20,
  },
  languageTab: {
    backgroundColor: colors.background,
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 5,

    height: 50,

    borderColor: colors.background3,
    borderWidth: 5,
    shadowColor: colors.background,
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,

    fontWeight: '600',
    textAlign: 'center',
  },
  hurryText: {
    fontSize: 16,
    color: colors.white,

    fontWeight: '500',
    paddingVertical: 5,
    width: '80%',
  },
});
