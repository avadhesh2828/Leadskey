import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Octicons from 'react-native-vector-icons/Octicons';
import {NavigationActions, StackActions} from 'react-navigation';
import {colors, spacing} from '../constants/appStyles';
export default function Header(props) {
  console.log('Props in header', props);
  function onProfilePress() {
    props.navigation.navigate({routeName: 'Profile'});
  }
  function onNotificationPress() {
    props.navigation.navigate({routeName: 'Help'});
  }
  return (
    <View
      style={{
        flexDirection: 'row',
        width: '100%',

        zIndex: 99999,

        backgroundColor: colors.background,
        height: spacing(75),
        elevation: 15,
        borderBottomColor: colors.background3,
        borderBottomWidth: 2,
        top: spacing(20),
      }}>
      <View
        style={{
          width: '75%',
          // height: "100%",
          justifyContent: 'center',
          alignItems: 'flex-start',
          paddingLeft: 30,
        }}>
        <Text
          style={{
            fontSize: spacing(18),
            fontWeight: 'bold',
            color: colors.white,
          }}>
          {props.title}
        </Text>
      </View>

      {/* <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          width: '20%',
        }}>
       
        <TouchableOpacity onPress={onNotificationPress}>
          <Ionicons
            name="notifications"
            size={24}
            color={colors.primaryLight}
          />
        </TouchableOpacity>
      </View> */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          width: '20%',
        }}>
        {/* <View
          style={{
            // height: "100%",
            // width: '15%',
            justifyContent: 'center',
            alignItems: 'center',
          }}> */}
        <TouchableOpacity onPress={onNotificationPress}>
          {/* <Ionicons
            name="notifications"
            size={24}
            color={colors.primaryLight}
          /> */}
        </TouchableOpacity>
        <TouchableOpacity onPress={onNotificationPress}>
          <Octicons name="question" size={24} color={'cyan'} />
        </TouchableOpacity>
      </View>
      {/* <View
          style={{
            // height: "100%",
            // width: '10%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <TouchableOpacity onPress={onProfilePress}>
            <Ionicons name="ios-person" size={24} color={colors.primaryLight} />
          </TouchableOpacity>
        </View> */}
      {/* </View> */}
    </View>
  );
}
