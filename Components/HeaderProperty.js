import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {NavigationActions, StackActions} from 'react-navigation';
import {colors, spacing} from '../constants/appStyles';
export default function HeaderProperty(props) {
  console.log('Props in header', props);
  function onProfilePress() {
    props.navigation.navigate({routeName: 'Profile'});
  }
  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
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
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingLeft: 20,
        }}>
        {props.isBack ? (
          <TouchableOpacity onPress={()=>props.navigation.goBack()}>
            <Ionicons
              name="chevron-back-outline"
              size={30}
              color={colors.white}
            />
          </TouchableOpacity>
        ) : null}
        <Text
          style={{
            fontSize: spacing(18),
            fontWeight: 'bold',
            color: colors.white,
            marginLeft: 10,
          }}>
          {props.title}
        </Text>
      </View>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          width: '20%',
        }}>
         { props.isHome ? 
        <View
          style={{
            // height: "100%",
            // width: '15%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <TouchableOpacity onPress={onHomePress}>
            <Ionicons name="home" size={24} color={colors.primaryLight} />
          </TouchableOpacity>
        </View>
        :
        null
}
      </View>
    </View>
  );
}
