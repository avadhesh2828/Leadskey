import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {colors, spacing} from '../../constants/appStyles';

export default function Notification(props) {
 

  return (
    <View style={{flex: 1, width: '100%',backgroundColor:colors.background}}>
      <View
        style={{
          flex: 1,
          width: '100%',
          backgroundColor:colors.background,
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
              color:colors.white,
              alignSelf: 'center',
            //   padding: '10%',
            }}>
            No Notification available right now .
          </Text>
        </View>
        
        
       
        
      </View>
      {/* <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});
