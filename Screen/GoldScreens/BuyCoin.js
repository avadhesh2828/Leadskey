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
import RoundButton from "../../Components/RoundButton";               
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';

export default function BuyCoin(props) {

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
           <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',padding:15,}}>
               <View style={{paddingVertical:10}}>
           <Image
              style={{ width: 100, height: 100, resizeMode: "cover",borderRadius:50 }}
              source={{
                uri: "https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg",
              }}
            />
            <Text style={{alignSelf:'center'}}>₹ 4500.00</Text>
            </View>
            <View style={{paddingVertical:10}}>
           <Image
              style={{ width: 100, height: 100, resizeMode: "cover",borderRadius:50 }}
              source={{
                uri: "https://tse2.mm.bing.net/th?id=OIP.okAG-dD5vHuHMMZnY0DbIgHaHT&pid=Api&P=0&w=154&h=152",
              }}
            />
            <Text style={{alignSelf:'center'}}>₹ 9000.00</Text>
            </View>
            <View style={{paddingVertical:10}}>
           <Image
              style={{ width: 100, height: 100, resizeMode: "cover",borderRadius:50 }}
              source={{
                uri: "https://www.euro-coins.tv/img03/Greece-100-Euro-Gold-Coin-Greek-Mythology-Hermes-2020-3268150-160057814888373.png",
              }}
            />
            <Text style={{alignSelf:'center'}}>₹ 13500.00</Text>
            </View>
            <View style={{paddingVertical:10}}>
           <Image
              style={{ width: 100, height: 100, resizeMode: "cover",borderRadius:50 }}
              source={{
                uri: "https://tse4.mm.bing.net/th?id=OIP._fh5mAnP0FTSuaMxkCSg1QHaG7&pid=Api&P=0&w=178&h=167",
              }}
            />
            <Text style={{alignSelf:'center'}}>₹ 18000.00</Text>
            </View>
            <View style={{paddingVertical:10}}>
           <Image
              style={{ width: 100, height: 100, resizeMode: "cover",borderRadius:50 }}
              source={{
                uri: "http://www.goldeneaglecoin.com/resource/productimages/2021-gold-1-greyhound.jpg",
              }}
            />
            <Text style={{alignSelf:'center'}}>₹ 22500.00</Text>
            </View>
            <View style={{paddingVertical:10}}>
           <Image
              style={{ width: 100, height: 100, resizeMode: "cover",borderRadius:50 }}
              source={{
                uri: "https://media.atkinsonsbullion.com/AtkinsonsBullion/media/product/auco14226/auco14226.png",
              }}
            />
            <Text style={{alignSelf:'center'}}>₹ 27000.00</Text>
            </View>
            
            
           </View>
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
