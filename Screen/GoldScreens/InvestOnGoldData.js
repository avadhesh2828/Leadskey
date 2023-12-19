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

export default function InvestOnGoldData(props) {
    // console.log("InvestOnGoldData",props);
//   function onPressInvestOnGoldDetails(item) {
//         props.navigation.navigate("InvestOnGoldDetails",{item:{item}});
//       }
  const data = [
    {
      name: 'Scheme : 1',
      Invested: '12%',
      Months: '12',
    },
    {
        name: 'Scheme : 2',
        Invested: '18%',
        Months: '18',
      },
      {
        name: 'Scheme : 3',
        Invested: '24%',
        Months: '24',
      },
      {
        name: 'Scheme : 4',
        Invested: '12%',
        Months: '30',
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
          
          <View style={{flex: 1, justifyContent: 'center'}}>
            <Text style={{fontWeight:'bold'}}>Schemes</Text>
          </View>
          <View style={{flex: 1, justifyContent: 'center'}}>
            <Text style={{fontWeight:'bold'}}>Invested</Text>
          </View>
          <View style={{flex: 1, justifyContent: 'center'}}>
              <Text style={{fontWeight:"bold"}}>Months</Text>
          </View>
          <View style={{flex: 1, justifyContent: 'center'}}><Text></Text></View>
        </View>

        <View style={{width: '100%'}}>
          {data.map((item, index) => (
            <View style={{flexDirection: 'row',width:'100%'}}>
              <View style={{flex: 1, justifyContent: 'center'}}>
                <Text>{item.name}</Text>
              </View>
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  paddingHorizontal: 20,
                }}>
                <Text>{item.Invested}</Text>
              </View>
              <View style={{flex: 1, justifyContent: 'center'}}>
                <Text>{item.Months}</Text>
              </View>
              <View style={{flex: 1, justifyContent: 'center', paddingLeft: 5}}>
              <RoundButton
                color="#F3950D"
                buttonText="Invest"
                dark
                hollow
                bold
                onPress={()=>props.navigation.navigate("InvestOnGoldDetails",{item})}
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
