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
import RoundButton from '../../Components/RoundButton';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';
import CheckBox from '@react-native-community/checkbox';

export default function SellGoldCoinsData(props) {
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  const data = [
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '₹ 4540.00',
      sp: '₹ 5200.00',
    },
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '₹ 4540.00',
      sp: '₹ 5200.00',
    },
    {
      uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
      cp: '₹ 4540.00',
      sp: '₹ 5200.00',
    },
    {
        uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
        cp: '₹ 4540.00',
        sp: '₹ 5200.00',
      },
      {
        uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
        cp: '₹ 4540.00',
        sp: '₹ 5200.00',
      },
      {
        uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
        cp: '₹ 4540.00',
        sp: '₹ 5200.00',
      },
      {
        uri: 'https://n3.sdlcdn.com/imgs/b/1/s/99Jewels-1-Gm-Gold-Coins-SDL524483360-1-ca9b9.jpg',
        cp: '₹ 4540.00',
        sp: '₹ 5200.00',
      },
    
  ];

  return (
    <ScrollView >
      <View
        style={{
          flex: 1,
          width: '100%',
          alignItems: 'center',
        //   backgroundColor: 'pink',
          padding: 5,
          flexDirection:'column',
          flexWrap:'wrap'
        }}>
        <View style={{flexDirection: 'row',width:'100%'}}>
          <View style={{flex: 1, justifyContent: 'center'}}><Text></Text></View>
          <View style={{flex: 1, justifyContent: 'center'}}>
            <Text>Purchased</Text>
          </View>
          <View style={{flex: 1, justifyContent: 'center'}}>
            <Text>Today Price</Text>
          </View>
          <View style={{flex: 1, justifyContent: 'center'}}>
            <TouchableOpacity onPress={() => {toggleCheckBox?setToggleCheckBox(false):setToggleCheckBox(true)}}>
              <Text>Select All</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{width: '100%'}}>
          {data.map((item, index) => (
            <View style={{flexDirection: 'row',width:'100%'}}>
              <View style={{flex: 1, justifyContent: 'center'}}>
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
              </View>
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  paddingHorizontal: 20,
                }}>
                <Text>{item.cp}</Text>
              </View>
              <View style={{flex: 1, justifyContent: 'center'}}>
                <Text>{item.sp}</Text>
              </View>
              <View style={{flex: 1, justifyContent: 'center', paddingLeft: 5}}>
                <CheckBox
                  disabled={false}
                  value={toggleCheckBox}
                  tintColors={{
                    false: 'gray',
                  }}
                  onValueChange={newValue => setToggleCheckBox(newValue)}
                />
              </View>
            </View>
          ))}
        </View>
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
