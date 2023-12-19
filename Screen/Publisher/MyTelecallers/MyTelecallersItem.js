import React, {useEffect, useState} from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import PhoneCallButton from '../../../Components/button/phoneCallButton';
import WhatsAppButton from '../../../Components/button/whatsAppButton';
import TextBox from '../../../Components/textBox';
import {colors, spacing} from '../../../constants/appStyles';
import GlobleStyles from '../../../Styles/GlobleStyles';
import Fontisto from 'react-native-vector-icons/Fontisto';
import {useUserInfo} from '../../../contexts/userInfo';
import {activeInactiveTelecaller} from '../../../api/auth';
import Loader from '../../../Components/loader';
import Ionicons from 'react-native-vector-icons/Ionicons';
import getAppConfig from '../../../config/appconfig';

export default function MyTelecallersItem(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const item = props?.item;
  const [checked, setChecked] = useState(item?.req_status == 1 ? true : false);

  const [isLoading, setLoading] = useState(false);

  const {user} = useUserInfo();
  const mobile = user?.mobile;
  const mpin = user?.mobile;
  const request_id = item?.req_id;

  const setActiveInactive = active_inactive => {
    setLoading(true);
    // let active_inactive = checked ? 1 : 3;
    activeInactiveTelecaller(mobile, mpin, request_id, active_inactive)
      .then(data => {
        if (data.status) {
          // setChecked(true);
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
    <View style={GlobleStyles.scrollItem}>
      <View style={{flexDirection: 'row'}}>
        <View style={GlobleStyles.scrollItemViewImage}>
          <Image
            style={GlobleStyles.scrollItemImage}
            // source={require('../../../assets/abdu.jpg')}
            source={{
              uri: item?.telecaller_photo
                ? `${siteBaseUrl}/public/telecallerPhotos/${item?.telecaller_photo}`
                : `${siteBaseUrl}/public/telecallerPhotos/telecaller.jpeg`,
            }}
          />
        </View>
        <View
          style={{justifyContent: 'center', marginLeft: spacing(10), flex: 1}}>
          <TextBox>{item?.telecaller_name}</TextBox>
        </View>
        <TouchableOpacity
          onPress={() => {
            setChecked(!checked);
            let active_inactive = !checked ? 1 : 3;
            setActiveInactive(active_inactive);
          }}
          style={{
            // backgroundColor: 'yellow',
            justifyContent: 'center',
            marginVertical: spacing(10),
            padding: spacing(5),
            width: undefined,
            minWidth: 50,
            height: undefined,
            minHeight: 50,
          }}>
          {isLoading ? (
            <Loader large />
          ) : checked ? (
            <Fontisto color={colors.green} name="checkbox-active" size={30} />
          ) : (
            <Fontisto color={colors.green} name="checkbox-passive" size={30} />
          )}
        </TouchableOpacity>
      </View>
      <View style={{justifyContent: 'center', margin: spacing(10)}}>
        <TextBox>Project Name : {item?.project_name}</TextBox>
        <TextBox>{item?.req_date}</TextBox>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 10,
        }}>
        {/* Implement Call list */}
        <TouchableOpacity
          onPress={() =>
            props.navigation.navigate('CallsListPublisher', {item})
          }
          style={{
            borderWidth: 1,
            borderColor: colors.white,
            borderRadius: spacing(10),
            flexDirection: 'row',
            paddingVertical: spacing(8),
            paddingHorizontal: spacing(10),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <TextBox style={{color: colors.white, fontWeight: 'bold'}}>
            {/* <Ionicons color={colors.white} name="logo-whatsapp" size={25} />{' '} */}
            Call List{' '}
          </TextBox>
        </TouchableOpacity>
        <WhatsAppButton
          WhatsAppNumber={item?.telecaller_mobile}></WhatsAppButton>
        <PhoneCallButton mobile={item?.telecaller_mobile}></PhoneCallButton>
      </View>
    </View>
  );
}
