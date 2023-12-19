import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import {telecallerEarnings} from '../../../api/auth';
import GradientButton from '../../../Components/button/gradientButton';
import Loader from '../../../Components/loader';
import TextBox from '../../../Components/textBox';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  spacing,
} from '../../../constants/appStyles';

import {useUserInfo} from '../../../contexts/userInfo';
import TelecallerEarningsItem from './TelecallerEarningsItem';

export default function TelecallerEarnings(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoading(true);
    telecallerEarnings(phone, mpin)
      .then(data => {
        if (data.status) {
          // const Sent = data.responseData?.Sent || [];
          // let Received = data.responseData?.Received || [];

          // Received = Received.map(item => ({
          //   ...item,
          //   isReceived: true,
          // }));
          setData(data.responseData?.Ernings);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        {isLoading ? (
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              flex: 1,
              height: SCREEN_HEIGHT - 200,
            }}>
            <Loader large />
          </View>
        ) : data.length ? (
          data.map((item, index) => (
            <View>
              <TelecallerEarningsItem
                // onPress={() => onItemPress(item)}
                item={item}
                navigation={props.navigation}
              />
            </View>
          ))
        ) : (
          <View
            style={{
              flexDirection: 'row',
              borderRadius: 5,
              backgroundColor: colors.background2,
              marginHorizontal: 20,
              marginVertical: 5,
              // width: "80%",
              padding: 10,
              alignItems: 'center',
              // elevation: 2,
              justifyContent: 'center',
              flex: 1,
            }}>
            <TextBox style={{fontSize: 16, color: colors.white}}>
              No Earnings
            </TextBox>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    margin: 10,
    width: SCREEN_WIDTH - 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginTop: 20,
  },
  touchStyle: {
    borderRadius: 15,
    backgroundColor: colors.background,
    elevation: 8,
    width: (SCREEN_WIDTH - 100) / 3,
    height: (SCREEN_WIDTH - 100) / 3,
    // paddingHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lableText: {
    color: colors.white,
    fontSize: spacing(20),
    marginVertical: 5,
  },
  sublabelText: {
    color: colors.white,
    fontSize: 10,
    marginTop: 5,
  },
  imageStyle: {
    width: 25,
    height: 25,
  },
});
