import React, {useEffect, useState} from 'react';
import {
  View,
  Button,
  Image,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import {useUserInfo} from '../contexts/userInfo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {getProjectInvPer, getProject} from '../api/auth';
import {colors, SCREEN_WIDTH} from '../constants/appStyles';
import getAppConfig from '../config/appconfig';

export default function ProjectComponent2(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const item = props?.item;
  // console.log('Props in ProjectComponent', props.item);
  const [isLoading2, setLoading2] = useState(true);
  const [tot_invest_perc, settot_invest_perc] = useState('');
  const [data, setData] = useState([]);
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const project_id = item.id;

  const getData2 = () => {
    setLoading2(true);
    if (item.project_type === 'Sale') {
      getProject(phone, mpin, project_id)
        .then(data => {
          if (data.status) {
            // const reversed = new Map([...map1].reverse());
            // setData(data.responseData);
            setData(data.responseData);
            console.log('get-project API response', data.responseData);
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          setLoading2(false);
        });
    } else {
      getProjectInvPer(phone, mpin, project_id)
        .then(data => {
          if (data.status) {
            // const reversed = new Map([...map1].reverse());
            // setData(data.responseData);
            settot_invest_perc(data.responseData.tot_invest_perc);
            console.log('Invested Data for invested ', data.responseData);
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          setLoading2(false);
        });
    }
  };

  // useEffect(() => {
  //   getData2();
  // }, []);

  return (
    <View
      style={{
        // flexDirection: 'row',
        borderRadius: 10,
        backgroundColor: colors.background2,
        // marginHorizontal: 10,
        marginVertical: 7,
        width: (SCREEN_WIDTH - 60) / 2,
        paddingTop: 25,
        padding: 15,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
      }}>
      <View
        style={{
          borderRadius: 20,
          height: 40,
          width: 40,
          overflow: 'hidden',
          elevation: 5,
          justifyContent: 'center',
          alignItems: 'center',
          // marginRight: 20,
          backgroundColor: colors.white,
        }}>
        <Image
          style={{width: 50, height: 50, resizeMode: 'cover'}}
          source={{
            uri: `${siteBaseUrl}/public/logos/${item?.logo}`,
          }}
        />
      </View>
      <View style={{paddingTop: 10}}>
        <Text style={{color: colors.white, fontSize: 14, fontWeight: 'bold'}}>
          {item.project_name}
        </Text>
        {item?.project_type === 'Sale' ? (
          <Text style={{fontSize: 12, color: '#b3b3b3'}}>
            {item?.category_name}
          </Text>
        ) : (
          <>
            <Text style={{fontSize: 12, color: '#b3b3b3'}}>
              {item?.category_name}
            </Text>
            {item?.roi ? (
              <Text style={{fontSize: 12, color: '#b3b3b3'}}>
                ROI : {item?.roi}%
              </Text>
            ) : null}
          </>
        )}
      </View>
      <View
        style={{
          alignItems: 'flex-end',
          flex: 2,
          paddingRight: 10,
          paddingTop: 20,
        }}>
        {item?.capital_amount ? (
          <Text style={{fontSize: 12, color: 'green'}}>
            Capital : {item?.sale_price} ₹
          </Text>
        ) : null}
        {item?.discount_price ? (
          <Text style={{fontSize: 12, color: 'green'}}>
            Sale Price : {item?.discount_price} ₹
          </Text>
        ) : null}
      </View>
      {/* <View
        style={{
          alignItems: 'flex-end',
          flex: 2,
          paddingRight: 10,
          paddingTop: 30,
        }}>
        {item.project_type === 'Sale' && (
          <Text style={{fontSize: 12, color: 'green'}}>
            Cost : {item.base_sale_value} {'\n'}Leads : {data?.tot_leads}
          </Text>
        )}
        {tot_invest_perc !== '' && (
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Ionicons name="caret-up-outline" size={10} color="green" />
            <Text style={{color: 'green', fontSize: 14}}>
              {tot_invest_perc}%
            </Text>
          </View>
        )}
      </View> */}
      <View style={{position: 'absolute', top: -8, left: -3}}>
        {item.project_type === 'Sale' ? (
          <Image
            style={{width: 70, height: 70}}
            resizeMode="contain"
            source={require('../assets/icon_images/label04.png')}
          />
        ) : (
          <Image
            style={{width: 70, height: 70}}
            resizeMode="contain"
            source={require('../assets/icon_images/label03.png')}
          />
        )}
      </View>
      {/* <View
        style={{
          width: 0,
          height: 0,
          backgroundColor: 'transparent',
          borderStyle: 'solid',
          borderRightWidth: 90,
          borderTopWidth: 90,
          borderRightColor: 'transparent',
          borderTopColor: colors.green,
          // transform: [{skewX: '90deg'}],
          position: 'absolute',
          top: 0,
          right: 0,
          // zIndex:99999,
          transform: [{rotate: '90deg'}],
          borderTopLeftRadius: 20,
        }}>
      </View>
      <View
        style={{
          // backgroundColor: 'transparent',
          // height: 40,
          // width: 90,
          transform: [{skewY: '45deg'}],
          position: 'absolute',
          flexDirection: 'row',
          top: 15,
          right: -10,
        }}>
        <View
          style={{
            height: 40,
            width: 20,
            borderLeftWidth: 20,
            borderLeftColor: 'transparent',
            borderBottomWidth: 40,
            borderBottomColor: colors.green,
          }}></View>
        <View
          style={{
            backgroundColor: colors.green,
            height: 40,
            width: 50,
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 10,
            // marginLeft:-1
          }}>
          <Text style={{color: colors.white, fontSize: 16}}>
            {item.project_type === 'Sale'
              ? 'Buy Now'
              : item.project_type === 'Investment'
              ? 'invest'
              : item.project_type}
          </Text>
        </View>
        <View
          style={{
            height: 40,
            width: 20,
            borderRightWidth: 20,
            borderRightColor: 'transparent',
            borderBottomWidth: 40,
            borderBottomColor: colors.green,
          }}></View>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  cutDiamond: {
    width: 20,
    height: 30,
  },
  cutDiamondTop: {
    width: 30 * 2,
    height: 20,
    backgroundColor: colors.red,
  },
  cutDiamondBottom: {
    width: 0,
    height: 0,
    borderTopWidth: 20,
    borderTopColor: 'red',
    borderLeftColor: 'transparent',
    borderLeftWidth: 30,
    borderRightColor: 'transparent',
    borderRightWidth: 30,
    borderBottomColor: 'transparent',
    borderBottomWidth: 0,
  },
});
