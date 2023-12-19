import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import {RadioButton} from 'react-native-paper';
import RoundButton from "../../Components/RoundButton";               
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';
import BuyGoldCoinsData from './BuyGoldCoinsData';

export default function BuyGoldCoins(props) {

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
           <Text style={{fontWeight:'bold',fontSize:20,alignSelf:'flex-start',padding:15}}>Buy Gold Coins</Text>
           <Text style={{fontWeight:'400',fontSize:16,alignSelf:'flex-start',paddingHorizontal:15}}>Your Coins : 20</Text>
           <ScrollView >
               
            <BuyGoldCoinsData navigation={props.navigation}/>
            
            
            
                       
            
            
           </ScrollView>
           <View style={{justifyContent:'space-around',flexDirection:'row',alignItems:'stretch'}}>
               <View style={{width:'45%'}}>          
                    <RoundButton
                color="#F3950D"
                buttonText="Transaction History"
                dark
                hollow
                bold
              />
              </View>
              <View style={{width:'45%'}}>          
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
