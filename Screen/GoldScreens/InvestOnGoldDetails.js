import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {RadioButton} from 'react-native-paper';
import RoundButton from '../../Components/RoundButton';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';
import InvestOnGoldData from './InvestOnGoldData';
export default function InvestOnGoldDetails(props) {
  // console.log("Props",props.navigation.state.params);
  let item = props.navigation.state.params.item;
  console.log('RAVI', item);
  // function onPressWallet() {
  //     props.navigation.navigate("Wallet");
  //   }
  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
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
  function onGoldPress() {}
  function onProfilePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Profile'})],
      }),
    );
  }

  return (
    <View style={{flex: 1, width: '100%'}}>
      <View
        style={{
          flex: 1,
          width: '100%',
          alignItems: 'center',
          backgroundColor: '#fff',
        }}>
        <Text
          style={{
            fontWeight: 'bold',
            fontSize: 20,
            alignSelf: 'flex-start',
            padding: 15,
          }}>
          Invest On Gold
        </Text>
        <Text
          style={{
            fontWeight: '400',
            fontSize: 16,
            alignSelf: 'flex-start',
            paddingHorizontal: 15,
            color: 'red',
          }}>
          Invest Everyday or Any day
        </Text>
        <Text style={{fontWeight: 'bold', fontSize: 28, alignSelf: 'center'}}>
          {item.name}
        </Text>
        <Text style={{fontWeight: '400', fontSize: 18, alignSelf: 'center'}}>
          Invested : {item.Invested}
        </Text>
        <Text style={{fontWeight: '400', fontSize: 18, alignSelf: 'center'}}>
          Months : {item.Months}
        </Text>
        <Text
          style={{
            fontWeight: '400',
            fontSize: 18,
            alignSelf: 'center',
            paddingTop: 25,
          }}>
          Add Amount
        </Text>
        <TextInput
          style={{
            height: 40,
            width: '50%',
            margin: 12,
            borderWidth: 1,
            padding: 10,
            borderRadius: 5,
            color:"#000",
          }}
          // onChangeText={onChangeNumber}
          // value={number}
          placeholder="Enter Amount"
          placeholderTextColor={'#666'}
          keyboardType="numeric"
        />
        
        <View
          style={{
            justifyContent: 'space-around',
            flexDirection: 'row',
            alignItems: 'stretch',
          }}>
          <View style={{width: '50%'}}>
            <RoundButton color="#F3950D" buttonText="Invest" dark hollow bold />
          </View>
          
        </View>
        <View>
        <Text
          style={{
            fontWeight: '300',
            fontSize: 18,
            alignSelf: 'flex-start',
            padding: 15,
          }}>
          Transaction History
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
          screen="gold"
          onHomePress={onHomePress}
          onWalletPress={onWalletPress}
          onGoldPress={onGoldPress}
          onProfilePress={onProfilePress}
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
