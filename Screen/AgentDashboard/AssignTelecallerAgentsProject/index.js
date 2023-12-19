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
import TabBar from '../../../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../../../Components/textBox';
import {useUserInfo} from '../../../contexts/userInfo';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  spacing,
} from '../../../constants/appStyles';

import {
  acceptCallsAgentsRequest,
  activeInactiveTelecallerAgents,
  assignedTelecallersAgents,
  assignedTelecallersPublisher,
  disputeCallsAgentsRequest,
  getAllTelecallerProfiles,
} from '../../../api/auth';

import Loader from '../../../Components/loader';
import GlobleStyles from '../../../Styles/GlobleStyles';
import Fontisto from 'react-native-vector-icons/Fontisto';
import FeatherIcon from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';

import PhoneCallButton from '../../../Components/button/phoneCallButton';
import WhatsAppButton from '../../../Components/button/whatsAppButton';
import onPressTabNavigation from '../../../util/navigation';

export default function AssignTelecallerAgentsProject(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const item = props.item;
  const project_id = item?.id;
  const project_type = item?.isRealEstate ? 're' : 'pr';

  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [showDialog, setShowDialog] = React.useState(false);
  const [assignTelecallerList, setAssignTelecallerList] = useState([{}, {}]);
  const [telecallers, setTelecallers] = useState([]);
  const [checked, setChecked] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoading(true);
    assignedTelecallersAgents(phone, mpin)
      .then(data => {
        if (data.status) {
          const Received = data.responseData?.Received || [];
          let Sent = data.responseData?.Sent || [];

          Sent = Sent.map(item => ({
            ...item,
            isSent: true,
          }));
          console.log('Data', [...Received, ...Sent]);
          setTelecallers([...Received, ...Sent]);
          let tempTele = [];
          [...Received, ...Sent].map(item =>
            tempTele.push({
              checkedValue: item?.req_status === 1 ? true : false,
            }),
          );
          setChecked(tempTele);
          console.log('Temp Tele', tempTele);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const setActiveInactive = (req_id, active_inactive) => {
    setLoading(true);
    // let active_inactive = checked ? 1 : 0;
    activeInactiveTelecallerAgents(phone, mpin, req_id, active_inactive)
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

  const getCallPublisherAccept = item => {
    // setLoading(true);
    // let active_inactive = checked ? 1 : 0;
    acceptCallsAgentsRequest(phone, mpin, item)
      .then(data => {
        if (data.status) {
          // setChecked(true);
          console.log('data', data);
          props.navigation.navigate('AcceptCallsListPublisher', {
            data: {
              callList: data?.responseData?.accepted_call_history,
              project_name: data?.responseData?.property_name,
              publisher_name: data?.responseData?.publisher_name,
            },
          });
        }
      })
      .catch(er => {
        console.log(er);
      });
    // .finally(() => {
    //   setLoading(false);
    // });
  };

  const getCallPublisherDispute = item => {
    // setLoading(true);
    // let active_inactive = checked ? 1 : 0;
    disputeCallsAgentsRequest(phone, mpin, item)
      .then(data => {
        if (data.status) {
          // setChecked(true);
          console.log('data', data);
          props.navigation.navigate('AcceptCallsListPublisher', {
            data: {
              callList: data?.responseData?.disputed_call_history,
              project_name: data?.responseData?.property_name,
              publisher_name: data?.responseData?.publisher_name,
            },
          });
        }
      })
      .catch(er => {
        console.log(er);
      });
    // .finally(() => {
    //   setLoading(false);
    // });
  };

  return isLoading ? (
    <View style={GlobleStyles.loaderScreen}>
      <Loader large />
    </View>
  ) : telecallers.length ? (
    telecallers.map((item, index) => (
      <View
        key={index}
        style={{
          flex: 1,
          flexDirection: 'column',
          // justifyContent: 'space-between',
          // alignItems: 'center',
          backgroundColor: colors.background3,
          paddingVertical: 10,
          paddingHorizontal: 20,
          marginTop: spacing(15),
        }}>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Image
            style={{
              width: 50,
              height: 50,
              borderColor: 'skyblue',
              // borderWidth: 2,
              // borderRadius: 50,
            }}
            resizeMode="contain"
            source={
              item?.telecaller_photo
                ? {
                    uri: `https://myleadskey.com/public/telecallerPhotos/${item?.telecaller_photo}`,
                  }
                : require('../../../assets/icon_images/userProfile.png')
            }
          />

          <View
            style={{
              flex: 1,
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              marginLeft: 20,
            }}>
            <TextBox style={styles.lableCaller}>
              {item?.telecaller_name + (index + 1)}
            </TextBox>
            <TextBox style={[styles.lableCaller, {fontSize: 14}]}>
              {item?.project_name
                ? item?.project_name
                : 'Project' + (index + 1)}
            </TextBox>
          </View>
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
          {/* <TouchableOpacity
              style={{
                flexDirection: 'column',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
                paddingBottom: 30,
                // width: '90%',
              }}
              // onPress={() => props.navigation.navigate('PublisherTabs')}
            >
              <View style={styles.languageTab}>
                <Text style={styles.tochLabel}>?</Text>
              </View>
            </TouchableOpacity> */}
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 5,
            marginTop: spacing(15),
          }}>
          <TouchableOpacity
            onPress={() => {
              setChecked({...checked, [index]: !checked[index]});
              let active_inactive = checked[index] ? 0 : 1;
              console.log('active_inactive', active_inactive);
              active_inactive(item?.req_id, active_inactive);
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
            ) : checked[index] ? (
              <Fontisto color={colors.green} name="checkbox-active" size={20} />
            ) : (
              <Fontisto
                color={colors.green}
                name="checkbox-passive"
                size={20}
              />
            )}
          </TouchableOpacity>
          {/* <TouchableOpacity>
              <Image
                style={{
                  width: spacing(30),
                  height: spacing(30),
                  tintColor: colors.goldLight,
                }}
                resizeMode="contain"
                source={require('../../assets/icon_images/directory.png')}
              />
            </TouchableOpacity> */}
          <TouchableOpacity
            // activeOpacity={0.9}
            // style={styles.touchAcceptStyle}
            onPress={() => {
              getCallPublisherAccept(item);
            }}>
            <FeatherIcon name="phone-call" color={colors.green} size={20} />
            {/* <Text style={[styles.lableText,{fontSize:10}]}>Accepted Calls</Text> */}
          </TouchableOpacity>
          <TouchableOpacity
            // activeOpacity={0.9}
            style={{marginRight: spacing(20)}}
            onPress={() => {
              getCallPublisherDispute(item);
            }}>
            <FeatherIcon color={colors.red} name="phone" size={20} />
            {/* <Text style={[styles.lableText,{fontSize:10}]}>Disputes</Text> */}
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              // width: '30%',
              alignContent: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: colors.whatsApp,
              borderRadius: spacing(10),
              paddingVertical: spacing(2),
              paddingHorizontal: spacing(10),
            }}
            onPress={() => {
              Linking.canOpenURL(
                `whatsapp://send?phone=${item?.telecaller_mobile}&text=${item?.telecaller_mobile}`,
              ).then(supported => {
                if (supported) {
                  Linking.openURL(
                    item?.telecaller_mobile
                      ? `whatsapp://send?phone=${item?.telecaller_mobile}&text=${item?.telecaller_mobile}`
                      : 'whatsapp://send?phone=+91000&text=${props?.WhatsAppMessage}',
                  );
                } else {
                  console.log("Don't know how to open WhatsApp ");
                }
              });
            }}>
            <Ionicons color={colors.whatsApp} name="logo-whatsapp" size={25} />
          </TouchableOpacity>
          <PhoneCallButton mobile={item?.telecaller_mobile}></PhoneCallButton>
        </View>
      </View>
    ))
  ) : (
    <View style={GlobleStyles.NoDataScreen}>
      <TextBox style={{fontSize: 16, color: colors.white}}>
        No Assigned Telecaller
      </TextBox>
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
    fontSize: spacing(25),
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
