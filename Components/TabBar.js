import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors, spacing} from '../constants/appStyles';
import TextBox from './textBox';
import McIcon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function TabBar(props) {
  let homeColor = props.screen === 'home' ? colors.gold : '#999';
  let walletColor = props.screen === 'wallet' ? colors.gold : '#999';
  let helpColor = props.screen === 'help' ? colors.gold : '#999';
  let profileColor = props.screen === 'profile' ? colors.gold : '#999';
  let addPropertiesColor =
    props.screen === 'addProperties' ? colors.gold : '#999';

  return (
    <View
      style={{
        flexDirection: 'row',
        flex: 1,
        width: '100%',
        backgroundColor: colors.background,
        elevation: 10,
      }}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
          onPress={props.onHomePress}>
          <Ionicons name="home" size={24} color={homeColor} />
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
          onPress={props.onWalletPress}>
          <Image
            style={{width: 24, height: 24, tintColor: walletColor}}
            resizeMode="contain"
            source={require('../assets/icon_images/icon02.png')}
          />
          {/* Golden color for save and earn icon is '#FFD700' */}
          {/* <Ionicons name="ios-clipboard" size={24} color={projectsColor} /> */}
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            position: 'absolute',
            backgroundColor: colors.background,
            height: 64,
            width: 64,
            bottom: 0,
            borderRadius: 32,
            // elevation:5
            // borderColor: '#ddd',
            // borderWidth: 0,
          }}
          onPress={props.onAddPropertyPress}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.background,
              height: 60,
              width: 60,
              // bottom: 10,
              borderRadius: 30,
              borderColor: addPropertiesColor,
              borderWidth: 2,
            }}>
            <Image
              style={{width: 35, height: 35}}
              source={require('../assets/icon_images/addProperty.png')}
            />
            {/* {props.screen === 'projects' ? (
            <Image
              style={{width: 35, height: 35}}
              source={require('../assets/icon_images/project-management-geruaa.png')}
            />
          ) : (
            <Image
              style={{width: 35, height: 35}}
              source={require('../assets/icon_images/project-management-grey.png')}
            />
          )} */}
            {/* <TextBox
              style={{color: '#FFD700', fontWeight: '500', fontSize:spacing(12)}}>
              {' '}
              Save {'\n'}& Earn
            </TextBox> */}
          </View>
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
          onPress={props.onhelpPress}>
          <McIcon name="navigation-variant" size={30} color={helpColor} />
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
          onPress={props.onProfilePress}>
          <Ionicons name="ios-person" size={24} color={profileColor} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
