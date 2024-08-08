import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';

import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../../../Components/textBox';
import Header from '../../../Components/Header';
import {
  acceptDeclineBrokerRequest,
  getAllListAgentProperties,
  getAuthAgentMyProperties,
  getBokerRequestToPublisher,
  myRealestateProjects,
  needTelecaller,
} from '../../../api/auth';
import {useUserInfo} from '../../../contexts/userInfo';
import {colors, SCREEN_HEIGHT, spacing} from '../../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import FeatherIcon from 'react-native-vector-icons/Feather';
import Loader from '../../../Components/loader';
import GlobleStyles from '../../../Styles/GlobleStyles';
import PhoneCallButton from '../../../Components/button/phoneCallButton';
import GradientButton from '../../../Components/button/gradientButton';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

export default function AgentsPublisherProperties(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;

  // console.log('User data is ', user);
  const [isLoading, setLoading] = useState(true);

  const [data, setData] = useState([]);

  const [checked, setChecked] = useState([]);
  // const [search, setSearch] = useState('');

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoading(true);
    getBokerRequestToPublisher(phone, mpin)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setData(data.responseData);
          console.log('getBokerRequestToPublisher', data);
          // setFilterList([...Projects, ...reProjects]);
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

  const acceptOrDeleteRequest = (requestStatus, request_id) => {
    setLoading(true);
    acceptDeclineBrokerRequest(phone, mpin, requestStatus, request_id)
      .then(data => {
        if (data.status) {
          props.navigation.navigate('AgentLandingScreen');
        }
        Toast.show({
          type: 'success',
          text1: `Property Request ${
            requestStatus === 1 ? 'Accepted' : 'Decline'
          } successfully `,
        });
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Failed to Accept or Decline Property',
        });
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  function onProjectsPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Projects'})],
      }),
    );
  }

  function onPressNavigation(screenName) {
    props.navigation.navigate(screenName);
  }

  return isLoading ? (
    <View style={GlobleStyles.loaderScreen}>
      <Loader large />
    </View>
  ) : (
    <ScrollView
      style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          padding: 20,
        }}>
        <TouchableOpacity
          onPress={() => {
            props.navigation.goBack();
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>Agents Request</Text>

        {/* <TouchableOpacity
        style={{
          borderRadius: 30,
          borderColor: colors.background3,
          borderWidth: 2,
          paddingVertical: 5,
          paddingHorizontal: spacing(15),
        }}
        onPress={() => onPressNavigation('AddProperty')}>
        <Text style={styles.realstateText}>+</Text>
      </TouchableOpacity> */}
      </View>

      {data.length ? (
        data.map((item, index) => (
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
                <TextBox style={{fontSize: 16, fontWeight: 'bold'}}>
                  {item?.auth_agent_name}
                </TextBox>
                <TextBox style={{fontSize: 14}}>
                  {item?.property_name ? item?.property_name : ''}
                </TextBox>
              </View>
              <TouchableOpacity
                // activeOpacity={0.9}
                // style={styles.touchAcceptStyle}
                style={{marginRight: spacing(10)}}
                onPress={() => {
                  Linking.openURL(
                    item?.moobile ? `tel:+91${item?.moobile}` : 'tel:+91000',
                  );
                }}>
                <FeatherIcon name="phone-call" color={colors.green} size={20} />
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
            {item?.request_status === 0 ? (
              <View
                style={{
                  marginLeft: '18%',
                  marginVertical: spacing(20),
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                }}>
                <GradientButton
                  disabled={item?.request_status === 0 ? false : true}
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: spacing(10),
                    paddingHorizontal: spacing(32),
                  }}
                  onPress={() => acceptOrDeleteRequest(2, item?.request_id)}>
                  {/* {rejecting ? (
              <Loader />
            ) : ( */}
                  <Text
                    style={{
                      color: colors.red,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}>
                    Decline
                  </Text>
                  {/* )} */}
                </GradientButton>
                <GradientButton
                  disabled={item?.request_status === 0 ? false : true}
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: spacing(10),
                    paddingHorizontal: spacing(32),
                    marginLeft: spacing(20),
                  }}
                  onPress={() => acceptOrDeleteRequest(1, item?.request_id)}>
                  {/* {accepting ? (
              <Loader />
            ) : ( */}
                  <Text
                    style={{
                      color: colors.green,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}>
                    Accept
                  </Text>
                  {/* )} */}
                </GradientButton>
              </View>
            ) : (
              <Text
                style={{
                  color: item?.request_status === 1 ? colors.green : colors.red,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  marginVertical: spacing(10),
                  fontSize: 20,
                }}>
                {item?.request_status === 1 ? 'Accepted' : 'Declined'}
              </Text>
            )}
          </View>
        ))
      ) : (
        <View
          style={{
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '50%',
          }}>
          <Ionicons name="home" size={spacing(100)} color={colors.white} />
          <Text style={[styles.realstateText, {marginTop: spacing(20)}]}>
            No Requests Found
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  lableText: {
    fontSize: 10,
    color: colors.white,
  },
  priceText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },
  tochLabel: {
    color: colors.primaryLight,
    fontSize: 20,
    fontWeight: '300',
    textAlign: 'center',
  },
  telecallerTest: {
    fontSize: 25,
    color: colors.primaryLight,

    fontWeight: '300',
    width: '90%',
    paddingLeft: 20,
  },
  languageTab: {
    backgroundColor: colors.background,
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 5,

    height: 50,

    borderColor: colors.background3,
    borderWidth: 5,
    shadowColor: colors.background,
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: spacing(4),
  },
  uploadContactsText: {
    fontSize: 14,
    color: colors.primary,

    fontWeight: '400',
    textAlign: 'center',
    alignSelf: 'center',
  },
  hurryText: {
    fontSize: 16,
    color: colors.white,

    fontWeight: '500',
    paddingVertical: 5,
    width: '80%',
  },
  cardStyle: {
    width: '85%',
    marginVertical: spacing(20),
    backgroundColor: colors.background3,
    paddingVertical: spacing(20),
    borderRadius: spacing(20),
    // flexDirection:'row',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 1,
  },
  button: {
    width: '20%',
    padding: spacing(8),
    backgroundColor: colors.background,
    borderColor: colors.background2,
    borderWidth: 1,
    color: 'white',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: spacing(20),
  },
});
