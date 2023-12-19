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
import {changeCallStatus, checkTelecallingStatus} from '../../../../api/auth';
import GradientButton from '../../../../Components/button/gradientButton';
import PhoneCallButton from '../../../../Components/button/phoneCallButton';
import TextBox from '../../../../Components/textBox';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_WIDTH,
  spacing,
} from '../../../../constants/appStyles';

import {useUserInfo} from '../../../../contexts/userInfo';
import GlobleStyles from '../../../../Styles/GlobleStyles';
import Toast from 'react-native-toast-message';
import AudioPlayer from '../../../../Components/audioPlayer';
import FeatherIcon from 'react-native-vector-icons/Feather';
import DateTimeFormat from '../../../../util/DateTimeFormat';
import getAppConfig from '../../../../config/appconfig';
import moment from 'moment';

export default function CallsListItem(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const {item, getData} = props;
  console.log('CallsListItem', item);
  //   const [showDialog, setShowDialog] = useState(false);
  const {user} = useUserInfo();

  const mobile = user?.mobile;
  const mpin = user?.mpin;
  const call_id = item?.id;
  const telecaller_id = item?.telecaller_id;
  const call_price = item?.customer_call_charge * item?.pulse;

  // const [call_status, setCall_status] = useState(item?.call_status);

  const [isLoading, setLoading] = useState(false);

  const [showAudioPlayer, setShowAudioPlayer] = useState(false);
  const [audioFile, setAudioFile] = useState('');

  const setStatus = call_status => {
    setLoading(true);

    changeCallStatus(
      mobile,
      mpin,
      call_id,
      telecaller_id,
      call_status,
      call_price,
    )
      .then(res => {
        if (res.status) {
          Toast.show({
            type: 'success',
            text1: res.message,
          });
        } else {
          Toast.show({
            type: 'error',
            text1: res.message,
          });
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        getData();
        setLoading(false);
      });
  };

  return (
    <View style={GlobleStyles.scrollItem}>
      <View style={{flexDirection: 'row'}}>
        <View style={{flex: 1}}>
          {item?.cust_name ? (
            <TextBox style={styles.nameText}>{item?.cust_name}</TextBox>
          ) : null}
          {item?.occupation ? (
            <TextBox style={styles.lableText}>{item?.occupation}</TextBox>
          ) : null}
          {/* {label: 'Not Connected', value: 0},
                  {label: 'Not Interest', value: 1},
                  {label: 'Call Again Date', value: 2},
                  {label: 'Interested', value: 3},
                  {label: 'Site Visit Request', value: 4}, */}
          {item?.feedback ? (
            <TextBox
              style={{
                color: colors.goldLight,
                fontSize: spacing(14),
                marginVertical: 3,
              }}>
              {item?.feedback == 0
                ? 'Not Connected'
                : item?.feedback == 1
                ? 'Not Interest'
                : item?.feedback == 2
                ? 'Call Again Date'
                : item?.feedback == 3
                ? 'Interested'
                : item?.feedback == 4
                ? 'Site Visit Request'
                : null}
            </TextBox>
          ) : null}
          {item?.cust_mobile ? (
            <TextBox style={styles.lableText}>{item?.cust_mobile}</TextBox>
          ) : null}
          {item?.created_at ? (
            <TextBox style={styles.lableText}>
              {moment(item?.created_at?.split(' ')[0]).format('DD-MMM-YYYY')} &{' '}
              {item?.call_time}
            </TextBox>
          ) : null}
        </View>
        <View
          style={{
            justifyContent: 'space-around',
            // backgroundColor: 'red',
            alignItems: 'center',
            padding: 5,
          }}>
          <TextBox style={styles.nameText}>
            ₹{item?.pulse * item?.customer_call_charge}
          </TextBox>
          {item?.record_url ? (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                paddingBottom: 8,
                paddingTop: 2,
              }}>
              <GradientButton
                style={{alignItems: 'center'}}
                // disabled={!item?.record_url}
                onPress={() => {
                  setAudioFile(item?.record_url);
                  setShowAudioPlayer(true);
                }}>
                <FeatherIcon color={colors.white} name="volume-2" size={25} />
              </GradientButton>
            </View>
          ) : null}
          <TextBox
            style={{
              color: colors.green,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
            {item?.overall_call_status}
          </TextBox>
        </View>

        <AudioPlayer
          visible={showAudioPlayer}
          audioFile={audioFile}
          onClose={() => setShowAudioPlayer(false)}
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          // paddingVertical: 3,
          // backgroundColor: 'red',
        }}>
        {item?.call_desc ? (
          <TextBox style={styles.lableText}>
            Call Desc. : {item?.call_desc}
          </TextBox>
        ) : null}
      </View>
      {item?.pulse ? (
        <TextBox style={styles.nameText}>{item?.pulse + ' pulse'}</TextBox>
      ) : null}

      {item?.overall_call_status !== 'Missed' ? (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            paddingVertical: 10,
          }}>
          {item?.call_status == 0 ? (
            <>
              <GradientButton
                disabled={isLoading}
                onPress={() => {
                  setStatus(1);
                }}>
                <TextBox style={{paddingHorizontal: 8}}>Accept</TextBox>
              </GradientButton>
              <GradientButton
                disabled={isLoading}
                onPress={() => {
                  setStatus(2);
                }}>
                <TextBox style={{paddingHorizontal: 8}}>Dispute</TextBox>
              </GradientButton>
            </>
          ) : null}
        </View>
      ) : null}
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
  nameText: {
    color: colors.white,
    fontSize: spacing(18),
    marginVertical: 3,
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
