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
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {Shadow} from 'react-native-shadow-2';
import ConfirmationDialog from '../../Components/confirmationDialog';
import {
  activeInactiveTelecaller,
  assignedTelecallersPublisher,
  disputeCallsPublisherRequest,
  getPublisherEarings,
} from '../../api/auth';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Loader from '../../Components/loader';
import GlobleStyles from '../../Styles/GlobleStyles';
import PhoneCallButton from '../../Components/button/phoneCallButton';
import WhatsAppButton from '../../Components/button/whatsAppButton';
import onPressTabNavigation from '../../util/navigation';
import {acceptCallsPublisherRequest} from '../../api/auth';
export default function PublisherTabs(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [showDialog, setShowDialog] = React.useState(false);
  const [assignTelecallerList, setAssignTelecallerList] = useState([{}, {}]);
  const [telecallers, setTelecallers] = useState([]);
  const [checked, setChecked] = useState([]);
  const [walletDetails, setWalletDetails] = useState([]);

  useEffect(() => {
    getData();
    getWalletDetails();
  }, []);

  const getData = () => {
    setLoading(true);
    assignedTelecallersPublisher(phone, mpin)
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
          //   // Change Responce here after testing
          //   setTelecallers([
          //     {
          //       req_id: 34,
          //       telecaller_id: 20,
          //       project_id: 109,
          //       project_type: 're',
          //       customer_id: 20,
          //       req_status: 0,
          //       req_date: '2022-12-31 09:45:57',
          //       project_name: 'Project-K',
          //       telecaller_name: 'Ras',
          //       photo: '',
          //     },
          //     {
          //       req_id: 34,
          //       telecaller_id: 20,
          //       project_id: 109,
          //       project_type: 're',
          //       customer_id: 20,
          //       req_status: 1,
          //       req_date: '2022-12-31 09:45:57',
          //       project_name: 'Project-K',
          //       telecaller_name: 'Ras',
          //       photo: '',
          //     },
          //     {
          //       req_id: 34,
          //       telecaller_id: 20,
          //       project_id: 109,
          //       project_type: 're',
          //       customer_id: 20,
          //       req_status: 2,
          //       req_date: '2022-12-31 09:45:57',
          //       project_name: 'Project-K',
          //       telecaller_name: 'Ras',
          //       photo: '',
          //     },
          //   ]);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getWalletDetails = () => {
    setLoading(true);
    getPublisherEarings(phone, mpin)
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

  const setActiveInactive = (req_id, active_inactive) => {
    setLoading(true);
    // let active_inactive = checked ? 1 : 0;
    activeInactiveTelecaller(phone, mpin, req_id, active_inactive)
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
    acceptCallsPublisherRequest(phone, mpin, item)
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
    disputeCallsPublisherRequest(phone, mpin, item)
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
  const onPressInvest = () => {
    props.navigation.navigate('Invest');
  };
  function onPressWallet() {
    props.navigation.navigate('Wallet');
  }

  function onPressProject() {
    props.navigation.navigate('MyProjects');
  }

  function onPressNavigation(screenName) {
    props.navigation.navigate(screenName);
  }

  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
  }

  function onHome2Press() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home2'})],
      }),
    );
  }
  function onWalletPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Wallet'})],
      }),
    );
  }
  function onSaveEarnPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'SaveEarn'})],
      }),
    );
  }
  function onProjectsPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Projects'})],
      }),
    );
  }

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%', marginBottom: 5}}>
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
                    <TextBox style={styles.lableText}>Calling Credits</TextBox>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <TextBox style={styles.priceText}>
                        ₹{' '}
                        {walletDetails?.total_telecalling_balance
                          ? walletDetails?.total_telecalling_balance
                          : '0'}
                      </TextBox>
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
                  props.navigation.navigate('Leads');
                }}>
                <FeatherIcon
                  color={colors.primary}
                  name="headphones"
                  size={30}
                />
                <TextBox style={styles.lableText}>My Leads</TextBox>
              </TouchableOpacity>
            </Shadow>

            {/* <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  props.navigation.navigate('TelemarketingProjects');
                }}>
                <Ionicons color={colors.primary} name="briefcase" size={30} />
                <TextBox style={styles.lableText}>Assigned Projects</TextBox>
              </TouchableOpacity>
            </Shadow> */}
            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  props.navigation.navigate('TelemarketingProjects');
                }}>
                <Image
                  style={styles.imageStyle}
                  resizeMode="contain"
                  source={require('../../assets/icon_images/telecallerTab.png')}
                />
                <TextBox style={styles.lableText}>Assign Caller</TextBox>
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
                  props.navigation.navigate('PublisherRequest');
                }}>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../../assets/icon_images/icon12.png')}
                />
                <TextBox style={styles.lableText}>Caller Requests</TextBox>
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
                <FeatherIcon color={colors.red} name="phone" size={30} />
                <TextBox style={styles.lableText}>Disputes</TextBox>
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
                  setShowDialog(true);
                }}>
                <FeatherIcon color={colors.green} name="phone" size={30} />
                <TextBox style={styles.lableText}>Accepted</TextBox>
              </TouchableOpacity>
            </Shadow>
         
          </View> */}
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
                  onPressNavigation('MyProperties');
                }}>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../../assets/icon_images/contacts.png')}
                />
                <TextBox style={styles.lableText}>Add Contacts</TextBox>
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
                  setShowDialog(true);
                }}>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../../assets/icon_images/products.png')}
                />
                <TextBox style={styles.lableText}>My Products</TextBox>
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
                  onPressNavigation('MyProperties');
                }}>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../../assets/icon_images/properties.png')}
                />
                <TextBox style={styles.lableText}>My Properties</TextBox>
              </TouchableOpacity>
            </Shadow>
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
                  onPressNavigation('AgentsPublisherProperties');
                }}>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../../assets/icon_images/properties.png')}
                />
                <TextBox style={styles.lableText}>Agents Requests</TextBox>
              </TouchableOpacity>
            </Shadow>
          </View>
        </View>
        <Text style={styles.telecallerTest}>Assigned Tele Caller</Text>
        {isLoading ? (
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
                      : require('../../assets/icon_images/userProfile.png')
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
                    setActiveInactive(item?.req_id, active_inactive);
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
                    <Fontisto
                      color={colors.green}
                      name="checkbox-active"
                      size={20}
                    />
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
                  <FeatherIcon
                    name="phone-call"
                    color={colors.green}
                    size={20}
                  />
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
                  <Ionicons
                    color={colors.whatsApp}
                    name="logo-whatsapp"
                    size={25}
                  />
                </TouchableOpacity>
                <PhoneCallButton
                  mobile={item?.telecaller_mobile}></PhoneCallButton>
              </View>
            </View>
          ))
        ) : (
          <View style={GlobleStyles.NoDataScreen}>
            <TextBox style={{fontSize: 16, color: colors.white}}>
              No Assigned Telecaller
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
          onWalletPress={() => onPressTabNavigation(props.navigation, 'Wallet')}
          onhelpPress={() =>
            onPressTabNavigation(props.navigation, 'Dashboard')
          }
          onAddPropertyPress={() =>
            onPressTabNavigation(props.navigation, 'AddProperty')
          }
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
    width: spacing(40),
    height: spacing(40),
    tintColor: colors.primary,
  },
  telecallerTest: {
    fontSize: 18,
    color: colors.primaryLight,

    fontWeight: '500',
    width: '90%',
    paddingLeft: 20,
  },
  tochLabel: {
    color: colors.primaryLight,
    fontSize: 14,
    fontWeight: '300',
    textAlign: 'center',
  },
  languageTab: {
    backgroundColor: colors.background,
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 5,
    // width: 70,
    // height: 50,

    borderColor: colors.black,
    borderWidth: spacing(0.3),
    shadowColor: colors.background3,
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  lableCaller: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'left',
  },
});
