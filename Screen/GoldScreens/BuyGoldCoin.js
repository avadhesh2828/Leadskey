import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {RadioButton} from 'react-native-paper';
import RoundButton from '../../Components/RoundButton';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';

export default function BuyGoldCoin(props) {
  let item = props.navigation.state.params.item;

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
        <View style={{ alignItems: 'stretch',flex:1}}>
          <View style={{paddingVertical: 10}}>
            <Image
              style={{
                width: 100,
                height: 100,
                resizeMode: 'cover',
                borderRadius: 50,
                alignSelf: 'center',
              }}
              source={{
                uri: `${item.uri}`,
              }}
            />
            <Text style={{alignSelf: 'center'}}>₹ {item.cp}</Text>
          </View>
          <View style={{flexDirection:'column',width:'100%'}}>
              <View style={{justifyContent:'space-between',flexDirection:'row'}}>
              <Text style={{alignSelf: 'center'}}>Qty.</Text>
              <TextInput  style={{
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
          placeholder="Enter Qty."
          placeholderTextColor={'#666'}
          keyboardType="numeric"></TextInput>
              
              </View>
              <View style={{justifyContent:'space-between',flexDirection:'row'}}>
              <Text >Today Price </Text>
              <Text >₹ {item.cp}</Text>
              </View>
              <View style={{justifyContent:'space-between',flexDirection:'row'}}>
              <Text >GST 18% </Text>
              <Text >{Number(item.cp)*18/100}</Text>
              </View>
              <View style={{justifyContent:'space-between',flexDirection:'row'}}>
              <Text >Total </Text>
              <Text >-</Text>
              </View>
          </View>

          <View style={{width: '50%',alignSelf:'center'}}>
            <RoundButton color="#F3950D" buttonText="Buy" dark hollow bold />
          </View>
        
        <View
          style={{
            justifyContent: 'space-around',
            flexDirection: 'row',
            alignItems: 'flex-end',
            paddingTop:20
          }}>
          <View style={{width: '45%'}}>
            <RoundButton
              color="#F3950D"
              buttonText="Transaction History"
              dark
              hollow
              bold
            />
          </View>
          <View style={{width: '45%'}}>
            <RoundButton
              color="#F3950D"
              buttonText="Schemes"
              dark
              hollow
              bold
            />
          </View>
        </View>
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
