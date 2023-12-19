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
import {checkTelecallingStatus} from '../../../api/auth';
import GradientButton from '../../../Components/button/gradientButton';
import PhoneCallButton from '../../../Components/button/phoneCallButton';
import TextBox from '../../../Components/textBox';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_WIDTH,
  spacing,
} from '../../../constants/appStyles';

import {useUserInfo} from '../../../contexts/userInfo';
import FeatherIcon from 'react-native-vector-icons/Feather';

export default function MyProjectTelecallerItem(props) {
  const {item} = props;
  console.log('MyProjectTelecallerItem', item);
  //   const [showDialog, setShowDialog] = useState(false);
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const project_id = item?.project_id;
  const project_type = item?.project_type;
  const [isLoading, setLoading] = useState(true);
  const [disabled, setDisabled] = useState(true);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoading(true);
    checkTelecallingStatus(phone, mpin, project_id, project_type)
      .then(data => {
        if (data.status) {
          console.log('checkTelecallingStatus', data);
          setDisabled(data?.responseData == 'Enable' ? false : true);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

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
              width:spacing(320)
            }} numberOfLines={3}>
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
            Publisher : {item?.publisher_name}
          </TextBox>
          <TextBox style={styles.lableText}>
            Requested : {item?.req_date}
          </TextBox>
          {/* <TextBox style={styles.lableText}>{JSON.stringify(item)}</TextBox> */}
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          marginVertical: spacing(15),
          // alignItems: 'flex-end',
          justifyContent: 'flex-end',
          marginRight: spacing(25),
        }}>
        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() =>
            props.navigation.navigate('CallsListTelecaller', {item})
          }>
          <View
            style={{
              borderWidth: 1,
              borderColor: colors.white,
              borderRadius: spacing(10),
              flexDirection: 'row',
              paddingVertical: spacing(5),
              paddingHorizontal: spacing(25),
              alignItems: 'center',
            }}>
            <Text style={{color: colors.white, fontWeight: 'bold'}}>
              Call's list
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <View
        style={{
          // marginHorizontal: '20%',
          marginVertical: 10,
          justifyContent: 'space-around',
          flexDirection: 'row',
        }}>
        {/* Need to update  publisher_mobile field here */}
        <PhoneCallButton iconButton={false} mobile={item?.publisher_mobile}>
          <FeatherIcon color={colors.white} name="phone-call" size={15} />
          <Text
            style={{
              color: 'white',
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
            {'   '}Owner{'   '}
          </Text>
        </PhoneCallButton>
        {/* <GradientButton
          style={{alignItems: 'center', justifyContent: 'center'}}
          //   onPress={() => setShowDialog(true)}
        >
          <Text
            style={{
              color: 'white',
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
            {'   '}Call to Publisher{'   '}
          </Text>
        </GradientButton> */}
        <GradientButton
          disabled={disabled}
          style={{alignItems: 'center', justifyContent: 'center'}}
          onPress={() => props.navigation.navigate('MarketingCall', {item})}>
          <Text
            style={{
              color: 'white',
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
            {'   '}Tele{'   '}
          </Text>
          <FeatherIcon color={colors.white} name="phone-call" size={15} />
        </GradientButton>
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
