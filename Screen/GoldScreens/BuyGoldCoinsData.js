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
import RoundButton from '../../Components/RoundButton';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';

export default function BuyGoldCoinsData(props) {
  const data = [
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '4540.00',
    },
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '4540.00',
    },
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '4540.00',
    },
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '4540.00',
    },
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '4540.00',
    },
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '4540.00',
    },
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '4540.00',
    },
    {
        uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
        cp: '4540.00',
      },
      {
        uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
        cp: '4540.00',
      },
      {
        uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
        cp: '4540.00',
      },
  ];

  return (
    <ScrollView>
      <View
        style={{
          flex: 1,
          width: '100%',
        //   alignItems: 'center',
        //   backgroundColor: 'pink',
        //   padding: 5,
          flexDirection: 'row',
          flexWrap: 'wrap',
        }}>
          {data.map((item, index) => (
            <View >
                <TouchableOpacity  onPress={()=>props.navigation.navigate("BuyGoldCoin",{item})}>
              <View style={{flex: 1, justifyContent: 'center',padding:10}}>
                <Image
                  style={{
                    width: 100,
                    height: 100,
                    resizeMode: 'cover',
                    borderRadius: 50,
                  }}
                  source={{
                    uri: item.uri,
                  }}
                />
                <Text style={{alignSelf:'center'}}>₹ {item.cp}</Text>
              </View>
              </TouchableOpacity>
            </View>
          ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});
