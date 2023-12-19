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
import TextBox from '../../../Components/textBox';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_WIDTH,
  spacing,
} from '../../../constants/appStyles';

import {useUserInfo} from '../../../contexts/userInfo';
import FeatherIcon from 'react-native-vector-icons/Feather';

export default function TelecallerEarningsItem(props) {
  const {item} = props;
  console.log('TelecallerEarningsItem', item);
  //   const [showDialog, setShowDialog] = useState(false);
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const project_id = item?.project_id;
  const project_type = item?.project_type;
  const [isLoading, setLoading] = useState(true);
  const [disabled, setDisabled] = useState(true);

  return (
    <View
      style={{
        borderRadius: 10,
        backgroundColor: colors.background2,
        marginVertical: 7,
        width: SCREEN_WIDTH - 20,
        paddingRight: 15,
        elevation: 5,
        marginHorizontal: 10,
        padding: 10,
      }}>
      <View style={{flexDirection: 'row'}}>
        <View
          style={{
            justifyContent: 'center',
            alignContent: 'center',
            width: 60,
            height: 60,
            // borderRadius: 100,
            overflow: 'hidden',
            // elevation: 5,
            //   borderWidth: 1,
            borderRadius: 50,
            margin: 5,
          }}>
          <Image
            style={{
              width: 60,
              height: 60,
              // resizeMode: 'center',
              alignSelf: 'center',
            }}
            source={require('../../../assets/realestate/image-2.jpg')}
          />
        </View>
        <View style={{justifyContent: 'center', marginLeft: spacing(10)}}>
          <Text
            style={{
              fontSize: spacing(24),
              color: colors.white,
            }}>
            {item?.project_name}
          </Text>
          <TextBox style={styles.lableText}>
            {item?.project_type == 're' ? 'Real Estate' : 'Project'}
          </TextBox>
        </View>
      </View>
      <View style={{flexDirection: 'row'}}>
        <View
          style={{
            flex: 5,
            // alignItems: 'center',
            // marginBottom: 15,
            // marginTop: 20,
            marginLeft: spacing(25),
          }}>
          <TextBox style={styles.lableText}>
            Earnings : ₹ {item?.earnings ? item?.earnings : '0'}
          </TextBox>
          <TextBox style={styles.lableText}>
            Publisher : {item?.publisher_name}
          </TextBox>
          {/* <TextBox style={styles.lableText}>
            Requested : {item?.req_date}
          </TextBox> */}
          {/* <TextBox style={styles.lableText}>{JSON.stringify(item)}</TextBox> */}
        </View>
      </View>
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
    fontSize: spacing(14),
    marginVertical: 3,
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
