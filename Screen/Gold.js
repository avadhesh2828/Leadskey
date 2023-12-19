import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {RadioButton} from 'react-native-paper';
import RoundButton from "../Components/RoundButton";
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../Components/TabBar';
import { colors } from '../constants/appStyles';

export default function Gold(props) {

    function onPressBuyGold() {
        props.navigation.navigate("BuyGoldCoins");
      }
      function onPressSellGold() {
        props.navigation.navigate("SellGoldCoins");
      }
      function onPressInvestOnGold() {
        props.navigation.navigate("InvestOnGold");
      }
      function onPressReedem() {
        props.navigation.navigate("Reedem");
      }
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
          backgroundColor:colors.white,
        }}>
            <View style={{ width: "90%" }}>
              <RoundButton
                color={colors.primary}
                buttonText="Buy Gold Coins"
                dark
                hollow
                bold
                onPress={onPressBuyGold}
              />
              <RoundButton
                color={colors.primary}
                buttonText="Sell Gold Coins"
                dark
                hollow
                bold
                onPress={onPressSellGold}
              />
              <RoundButton
                color={colors.primary}
                buttonText="Invest on Gold"
                dark
                hollow
                bold
                onPress={onPressInvestOnGold}
              />
              <RoundButton
                color={colors.primary}
                buttonText="Reedem"
                dark
                hollow
                bold
                onPress={onPressReedem}
              />
            </View>
        {/* <View style={{ alignItems: "center", marginTop: 30 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>₹</Text>
            <Text style={styles.priceText}>105227</Text>
          </View>
          <Text style={{ fontSize: 12, color: "#aaa" }}>CURRENT BALANCE</Text>
        </View> */}
        {/* <View
          style={{ flexDirection: "row", width: "80%", marginVertical: 20 }}
        >
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            
            <Text>Add Funds</Text>
          </View>
          
        
      </View> */}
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
