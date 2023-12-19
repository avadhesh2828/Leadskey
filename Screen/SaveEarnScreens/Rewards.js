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
import {colors, spacing} from '../../constants/appStyles';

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
          backgroundColor: "#FFF",
          paddingTop: '5%',
        }}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            // width:"90%",
            flex:1,
            margin:"5%",
          }}>
          <Text
            style={{
              fontSize:spacing(24),
            //   fontWeight: 'bold',
              color: 'black',
              alignSelf: 'center',
            //   padding: '10%',
            }}>
            No rewards available right now .
          </Text>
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
