import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';
import TextBox from '../../Components/textBox';
import {colors} from '../../constants/appStyles';

export default function SaveEarn(props) {
  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
  }

  function onSaveEarnPress() {}
  function onProjectsPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Projects'})],
      }),
    );
  }

  return (
    <View style={{flex: 1, width: '100%'}}>
      <View
        style={{
          flex: 1,
          width: '100%',
          backgroundColor: "#FFD700",
          paddingTop: '5%',
        }}>
        <View
          style={{
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
          }}>
          <Text
            style={{
              fontSize: 28,
              fontWeight: 'bold',
              color: 'white',
              alignSelf: 'flex-start',
              paddingLeft: '10%',
              textShadowColor:"black",
              textShadowRadius:10,
            }}>
            Plan your
          </Text>
        </View>
        <View>
          <Text
            style={{
              fontSize: 36,
              fontWeight: 'bold',
              color: 'white',
              alignSelf: 'flex-start',
              paddingLeft: '20%',
              textShadowColor:"black",
              textShadowRadius:10,
            }}>
            SAVINGS
          </Text>
        </View>
        <View>
          <Text
            style={{
              fontSize: 28,
              fontWeight: 'bold',
              color: 'white',
              alignSelf: 'flex-start',
              paddingLeft: '10%',
              textShadowColor:"black",
              textShadowRadius:10,
            }}>
            we will add
          </Text>
        </View>
        <View>
          <Text
            style={{
              fontSize: 36,
              fontWeight: 'bold',
              color: 'white',
              alignSelf: 'flex-start',
              paddingLeft: '20%',
              textShadowColor:"black",
              textShadowRadius:10,
            }}>
            PROFIT
          </Text>
        </View>
        <View>
          <Image
            style={{
              width: '90%',
              height: '70%',
              resizeMode: 'contain',
              alignSelf: 'center',
            }}
            source={require('../../assets/save&earn_middle.png')}
          />
        </View>
      </View>
      <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="saveEarn"
          onHomePress={onHomePress}
          onProjectsPress={onProjectsPress}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});
