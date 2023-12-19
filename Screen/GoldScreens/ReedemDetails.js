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
import { colors } from '../../constants/appStyles';
export default function ReedemDetails(props) {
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
       
        
        <Text style={{fontWeight: 'bold', fontSize: 28, alignSelf: 'center'}}>
          {item.name}
        </Text>
        <Text style={{fontWeight: '400', fontSize: 18, alignSelf: 'center'}}>
           {item.invested}
        </Text>
        
        
        
        <View
          style={{
            justifyContent: 'space-around',
            flexDirection: 'row',
            alignItems: 'stretch',
          }}>
          <View style={{width: '50%'}}>
            <RoundButton color={colors.primary} buttonText="Reedem" dark hollow bold />
          </View>
          
        </View>

        <View>
        <Text
          style={{
            fontWeight: '500',
            fontSize: 18,
            alignSelf: 'flex-start',
            paddingTop: 15,
            alignSelf:'center',
            color:'green'
          }}>
          Reedemed
        </Text>
        <Text
          style={{
            fontWeight: '400',
            fontSize: 16,
            alignSelf: 'flex-start',
            paddingBottom:20,
            color: 'red',
            alignSelf:'center'
          }}>
          code. RDGLM1234F
        </Text>
        <Text
          style={{
            fontWeight: '400',
            fontSize: 16,
            alignSelf: 'flex-start',
            paddingHorizontal: 15,
            color: 'red',
            alignSelf:'center'
          }}>
          Pick gold which Gold Companies listed below . 
        </Text>
        <View style={{justifyContent:'space-around',flexDirection:'row',alignItems:'stretch'}}>
        <View style={{width: '90%',alignSelf:'center',alignItems:'stretch'}}>
            <RoundButton color={colors.primary} buttonText="Lalita Jewelleries" dark hollow bold />
            <RoundButton color={colors.primary} buttonText="Kalyan Jewelleries" dark hollow bold />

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
