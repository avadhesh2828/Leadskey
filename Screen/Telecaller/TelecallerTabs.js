import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Pressable,
} from 'react-native';
import TabBar from '../../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_WIDTH,
  spacing,
} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MCIcon from 'react-native-vector-icons/MaterialIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {Shadow} from 'react-native-shadow-2';
import ConfirmationDialog from '../../Components/confirmationDialog';
import PopupView from '../../Components/popup';
import {
  acceptCallsTelecallerRequest,
  acceptTelecallerRequest,
  assignedProjectsTelecaller,
  disputeCallsTelecallerRequest,
  getInvestmentEarings,
  getTelecallEarings,
  getTelecallingProjects,
} from '../../api/auth';
import GlobleStyles from '../../Styles/GlobleStyles';
import moment from 'moment';
import onPressTabNavigation from '../../util/navigation';

export default function TelecallerTabs(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [showDialog, setShowDialog] = React.useState(false);
  const [assignTelecallerList, setAssignTelecallerList] = useState([]);
  const [visible, setVisible] = useState([]);
  const [walletDetails, setWalletDetails] = useState([]);

  useEffect(() => {
    getData();
    getWalletDetails();
  }, []);

  const getWalletDetails = () => {
    setLoading(true);
    getTelecallEarings(phone, mpin)
      .then(data => {
        if (data.status) {
          setWalletDetails(data.responseData);
          console.log('Projects Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getData = () => {
    setLoading(true);
    assignedProjectsTelecaller(phone, mpin)
      .then(data => {
        if (data.status) {
          const Received = data.responseData?.Received || [];
          let Sent = data.responseData?.Sent || [];
          Sent = Sent.map(item => ({
            ...item,
            isRealEstate: true,
          }));
          let visibleData = [...Received, ...Sent].map(() => false);
          console.log('visibleData', visibleData);
          setVisible(visibleData);
          setData([...Received, ...Sent]);
          console.log('getTelecallingProjects', data, Received, Sent);
          setAssignTelecallerList([...Received, ...Sent]);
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

  const onChangePop = (index, value) => {
    let tempObj = [...visible];
    console.log('Before ', tempObj);
    tempObj[index] = value;
    console.log('after ', tempObj);
    setVisible(tempObj);
  };

  const getCallTelecallerAccept = item => {
    setLoading(true);
    // let active_inactive = checked ? 1 : 0;
    acceptCallsTelecallerRequest(phone, mpin, item)
      .then(data => {
        if (data.status) {
          // setChecked(true);
          console.log('data', data);
          props.navigation.navigate('AcceptCallsListPublisher', {
            data: {
              callList: data?.responseData?.accepted_call_history,
              project_name: data?.responseData?.property_name,
              publisher_name: data?.responseData?.publisher_name,
              isTelecaller: true,
            },
          });
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getCallTelecallerDispute = item => {
    setLoading(true);
    // let active_inactive = checked ? 1 : 0;
    disputeCallsTelecallerRequest(phone, mpin, item)
      .then(data => {
        if (data.status) {
          // setChecked(true);
          console.log('data', data);
          props.navigation.navigate('AcceptCallsListPublisher', {
            data: {
              callList: data?.responseData?.disputed_call_history,
              project_name: data?.responseData?.property_name,
              publisher_name: data?.responseData?.publisher_name,
              isTelecaller: true,
            },
          });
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
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            marginBottom: 15,
            marginTop: 20,
          }}>
          <View style={{flex: 1, alignItems: 'center', margin: 10}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                width: '100%',
                // marginTop: 30,
              }}>
              <View
                style={{
                  margin: 10,
                  width: '90%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    borderRadius: 10,
                    backgroundColor: colors.background,
                    elevation: 8,
                    width: '100%',
                    padding: spacing(20),
                    marginHorizontal: spacing(20),
                    // paddingHorizontal: 5,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderColor: '#fff7',
                    borderWidth: 1,
                  }}>
                  <View
                    style={{
                      // flexDirection: 'row',

                      // paddingHorizontal: 5,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <TextBox style={styles.lableText}>Wallet Balance</TextBox>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <TextBox style={styles.priceText}>
                        ₹{' '}
                        {walletDetails?.wallet_balance
                          ? walletDetails?.wallet_balance
                          : '0'}
                      </TextBox>
                      <Pressable
                        onPress={() => props.navigation.navigate('Wallet')}>
                        <MCIcon
                          name="arrow-right"
                          size={30}
                          color={colors.green}
                        />
                      </Pressable>
                    </View>
                  </View>
                  <Image
                    style={{
                      width: spacing(40),
                      height: spacing(40),
                      tintColor: colors.white,
                      marginRight: spacing(20),
                    }}
                    resizeMode="contain"
                    source={require('../../assets/icon_images/ruppe.png')}
                  />
                  <View
                    style={{
                      // paddingHorizontal: 5,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <TextBox style={styles.lableText}>Total Earnings</TextBox>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <TextBox style={styles.priceText}>
                        ₹{' '}
                        {walletDetails?.total_earnings?.earnings
                          ? walletDetails?.total_earnings?.earnings
                          : '0'}
                      </TextBox>

                      <Pressable
                        onPress={() =>
                          props.navigation.navigate('TelecallerEarnings')
                        }>
                        <MCIcon
                          name="arrow-right"
                          size={30}
                          color={colors.green}
                        />
                      </Pressable>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}></View>
                    </View>
                  </View>
                </View>
              </View>
              {/* <View
                style={{
                  width: '20%',
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 5,
                  marginTop: -20,
                }}>
                <Image
                  style={{width: 75, height: 75}}
                  resizeMode="center"
                  source={require('../../assets/logo.png')}
                />
              </View> */}
            </View>
          </View>
          <View style={styles.itemContainer}>
            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  props.navigation.navigate('AddTelecallerProfile');
                }}>
                <Ionicons color={colors.primary} name="person" size={30} />
                {/* <Image
                  style={styles.imageStyle}
                  // resizeMode='stretch'
                  source={require('../../assets/icon_images/icon12.png')}
                /> */}
                <TextBox style={styles.lableText}>Profile</TextBox>
              </TouchableOpacity>
            </Shadow>

            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  props.navigation.navigate('TelecallerTelemarketingProjects');
                }}>
                <Image
                  style={{
                    width: spacing(40),
                    height: spacing(40),
                    tintColor: colors.primary,
                  }}
                  resizeMode="contain"
                  source={require('../../assets/icon_images/properties.png')}
                />

                <TextBox style={styles.lableText}>My Projects</TextBox>
              </TouchableOpacity>
            </Shadow>

            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  props.navigation.navigate('TelecallerRequest');
                }}>
                <Image
                  style={{
                    width: spacing(30),
                    height: spacing(30),
                    tintColor: colors.primary,
                  }}
                  resizeMode="contain"
                  source={require('../../assets/icon_images/icon12.png')}
                />
                <TextBox style={styles.lableText}>Requests</TextBox>
              </TouchableOpacity>
            </Shadow>
          </View>

          {/* <View style={styles.itemContainer}>
            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  setShowDialog(true);
                }}>
                <FeatherIcon
                  name="phone-call"
                  color={colors.primary}
                  size={35}
                />
                <TextBox style={styles.lableText}>Accepted Calls</TextBox>
              </TouchableOpacity>
            </Shadow>
          </View> */}
        </View>
        <Text style={styles.telecallerTest}>Assigned Projects</Text>
        {assignTelecallerList.length > 0 ? (
          assignTelecallerList.map((item, index) => (
            <View
              style={{
                flex: 1,
                flexDirection: 'column',
                // justifyContent: 'space-between',
                // alignItems: 'center',
                backgroundColor: colors.background3,
                paddingVertical: 10,
                paddingHorizontal: 15,
                marginTop: spacing(15),
              }}>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View
                  style={{
                    flex: 1,
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    marginLeft: 20,
                  }}>
                  <Text style={[styles.lableCaller, {fontSize: spacing(16)}]}>
                    {item?.project_name}
                  </Text>
                  <Text style={[styles.lableCaller, {fontSize: spacing(14)}]}>
                    {item?.publisher_name}
                  </Text>
                  <Text style={[styles.lableCaller, {fontSize: spacing(12)}]}>
                    {moment(item?.req_date).format('DD MMMM YY HH:MM:SS ')}
                  </Text>
                  {/* <Text style={[styles.lableCaller,{fontSize :spacing(14)}]}>
                  {item?.project_type}
                </Text> */}
                </View>
                <TouchableOpacity
                  onPress={() => onChangePop(index, !visible[index])}
                  style={{
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    paddingBottom: 30,
                    // width: '90%',
                  }}
                  // onPress={() => props.navigation.navigate('PublisherTabs')}
                >
                  <View style={[styles.languageTab, {color: colors.gray}]}>
                    <Text style={[styles.tochLabel, {color: colors.gray}]}>
                      Discuss Property
                    </Text>
                  </View>
                </TouchableOpacity>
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
                  onPress={() =>
                    props.navigation.navigate('CallsListTelecaller', {
                      item: item,
                    })
                  }>
                  <Image
                    style={{
                      width: 30,
                      height: 30,
                      tintColor: colors.primary,
                      marginLeft: spacing(10),
                    }}
                    resizeMode="contain"
                    source={require('../../assets/icon_images/directory.png')}
                  />
                </TouchableOpacity>
                <View
                  style={{
                    // flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 5,
                    // marginTop: spacing(15),
                    borderWidth: 1,
                    borderColor: colors.gray,
                    borderRadius: 10,
                  }}>
                  <TouchableOpacity
                    // activeOpacity={0.9}
                    // style={styles.touchAcceptStyle}
                    onPress={() => {
                      getCallTelecallerAccept(item);
                    }}>
                    <FeatherIcon name="plus" color={colors.green} size={15} />
                    {/* <Text style={[styles.lableText,{fontSize:10}]}>Accepted Calls</Text> */}
                  </TouchableOpacity>
                  <Text
                    style={[
                      styles.tochLabel,
                      {color: colors.gray, marginHorizontal: spacing(10)},
                    ]}>
                    Reports
                  </Text>
                  <TouchableOpacity
                    // activeOpacity={0.9}
                    // style={styles.touchAcceptStyle}
                    onPress={() => {
                      getCallTelecallerDispute(item);
                    }}>
                    <FeatherIcon color={colors.red} name="minus" size={15} />
                    {/* <Text style={[styles.lableText,{fontSize:10}]}>Disputes</Text> */}
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  style={[styles.startCallTab]}
                  onPress={() =>
                    props.navigation.navigate('CallingContact', {data: item})
                  }>
                  <Image
                    style={{
                      width: 30,
                      height: 30,
                    }}
                    resizeMode="contain"
                    source={require('../../assets/icon_images/telecaller.png')}
                  />
                  <Text
                    style={[
                      styles.tochLabel,
                      {fontSize: 14, fontWeight: '300', textAlign: 'center'},
                    ]}>
                    Start Calling
                  </Text>
                </TouchableOpacity>
              </View>
              <PopupView
                onRequestClose={() => onChangePop(index, false)}
                visible={visible[index]}
                cardStyle={styles.cardStyle}>
                <Text
                  style={[
                    styles.tochLabel,
                    {fontSize: 16, fontWeight: '300', textAlign: 'center'},
                  ]}>
                  Discuss About Property
                </Text>
                <View
                  style={{
                    // flex: 1,
                    width: '85%',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    // padding: 5,
                    // marginTop: spacing(15),
                    // paddingLeft: spacing(20),
                    paddingTop: spacing(20),
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(`tel:${item?.publisher_mobile}`);
                    }}
                    style={{
                      // width: '30%',
                      alignContent: 'center',
                      justifyContent: 'center',
                      // paddingVertical: 10,
                    }}>
                    <FeatherIcon color={colors.green} name="phone" size={30} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      // width: '30%',
                      alignContent: 'center',
                      justifyContent: 'center',
                    }}
                    onPress={() => {
                      Linking.canOpenURL(
                        `whatsapp://send?phone=${item?.publisher_mobile}&text=${item?.publisher_mobile}`,
                      ).then(supported => {
                        if (supported) {
                          Linking.openURL(
                            // item?.publisher_mobile
                            //   ?
                            `whatsapp://send?phone=${item?.publisher_mobile}&text=${item?.publisher_mobile}`,
                            // : 'whatsapp://send?phone=+91000&text=${props?.WhatsAppMessage}',
                          );
                        } else {
                          console.log("Don't know how to open WhatsApp ");
                        }
                      });
                    }}>
                    <Ionicons
                      color={colors.whatsApp}
                      name="logo-whatsapp"
                      size={30}
                    />
                  </TouchableOpacity>
                </View>
              </PopupView>
            </View>
          ))
        ) : (
          <View style={GlobleStyles.NoDataScreen}>
            <TextBox style={{fontSize: 16, color: colors.white}}>
              No Assigned Projects
            </TextBox>
          </View>
        )}
      </ScrollView>

      <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          // screen="home"
          onHomePress={() => onPressTabNavigation(props.navigation, 'Home')}
          onProfilePress={() =>
            onPressTabNavigation(props.navigation, 'Profile')
          }
          onWalletPress={() =>
            onPressTabNavigation(props.navigation, 'AddProducts')
          }
          onhelpPress={() =>
            onPressTabNavigation(props.navigation, 'AddServices')
          }
          onAddPropertyPress={props.navigation}
        />
      </View>
      <ConfirmationDialog
        visible={showDialog}
        confirmText="OK"
        hideCancel={true}
        onRequestClose={() => setShowDialog(false)}
        title="this feature will be updated soon ."
        onConfirm={() => {
          setShowDialog(false);
        }}
      />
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
  touchAcceptStyle: {
    // borderRadius: 15,
    // backgroundColor: colors.background,
    // elevation: 8,
    width: (SCREEN_WIDTH - 100) / 3,
    height: (SCREEN_WIDTH - 100) / 3,
    // paddingHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lableText: {
    color: colors.white,
    fontSize: 12,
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
  iconText: {
    color: colors.primary,
    fontSize: 30,
    marginVertical: -5,
  },
  lableCaller: {
    color: colors.white,
    fontSize: spacing(18),
    fontWeight: '600',

    marginTop: 5,
  },
  tochLabel: {
    color: colors.primaryLight,
    fontSize: 14,
    fontWeight: '300',
    textAlign: 'center',
  },
  languageTab: {
    // backgroundColor: colors.background,
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: colors.gray,

    // borderColor: colors.black,
    // borderWidth: spacing(0.3),
    // shadowColor: colors.background3,
    // shadowOffset: {width: 2, height: 2},
    // shadowOpacity: 0.8,
    // shadowRadius: 3,
  },
  startCallTab: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 30,
    paddingHorizontal: 10,

    borderColor: colors.background,
    borderWidth: 5,
    shadowColor: colors.black,
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  telecallerTest: {
    fontSize: 18,
    color: colors.primary,

    fontWeight: '500',
    width: '90%',
    paddingLeft: 20,
  },
  cardStyle: {
    width: '85%',
    padding: spacing(30),
    backgroundColor: colors.background,
    borderRadius: spacing(20),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },
});
