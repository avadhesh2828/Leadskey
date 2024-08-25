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
                    <TextBox style={styles.lableText}>
                      Add to share credits
                    </TextBox>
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
                    <TextBox style={styles.lableText}>
                      Tele marketing credits
                    </TextBox>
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
            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  onPressNavigation('ProductsListScreen');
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
                  onPressNavigation('ServicesListScreen');
                }}>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../../assets/icon_images/appointment.png')}
                />
                <TextBox style={styles.lableText}>List Services</TextBox>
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
                  onPressNavigation('AdvertisementListScreen');
                }}>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../../assets/icon_images/contacts.png')}
                />
                <TextBox style={styles.lableText}>Post An Ads</TextBox>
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
            <Shadow
              distance={4}
              startColor={'#fff7'}
              // endColor={'#fff0'}
              offset={[0, 0]}>
              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.touchStyle}
                onPress={() => {
                  props.navigation.navigate('AgentsPublisherProperties');
                }}>
                <Image
                  style={styles.imageStyle}
                  // resizeMode="contain"
                  source={require('../../assets/icon_images/properties.png')}
                />
                <TextBox style={styles.lableText}>Agents Request</TextBox>
              </TouchableOpacity>
            </Shadow>
          </View>
        </View>
        <TouchableOpacity
          activeOpacity={0.9}
          style={{
            width: '95%',
            marginHorizontal: spacing(10),

            // borderColor: colors.black,
            borderWidth: 2,
            shadowColor: colors.black,
            shadowOffset: {width: 2, height: 2},
            shadowOpacity: 0.8,
            shadowRadius: 3,
            borderRadius: spacing(10),
            marginVertical: spacing(10),
          }}
          onPress={() => {
            onPressNavigation('ShareAndEarn');
          }}>
          <Image
            style={{
              width: '100%',
              height: spacing(120),
              resizeMode: 'contain',
            }}
            // resizeMode="contain"
            source={require('../../assets/banners/share.png')}
          />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.9}
          style={{
            width: '95%',
            marginHorizontal: spacing(10),

            // borderColor: colors.black,
            borderWidth: 2,
            shadowColor: colors.black,
            shadowOffset: {width: 2, height: 2},
            shadowOpacity: 0.8,
            shadowRadius: 3,
            borderRadius: spacing(10),
            marginVertical: spacing(10),
          }}
          onPress={() => {
            // onPressNavigation('TelemarketingProjects');
            onPressNavigation('AssignTelecaller');
          }}>
          <Image
            style={{
              width: '100%',
              height: spacing(120),
              resizeMode: 'contain',
            }}
            // resizeMode="contain"
            source={require('../../assets/banners/telecaller.png')}
          />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.9}
          style={{
            width: '95%',
            marginHorizontal: spacing(10),

            // borderColor: colors.black,
            borderWidth: 2,
            shadowColor: colors.black,
            shadowOffset: {width: 2, height: 2},
            shadowOpacity: 0.8,
            shadowRadius: 3,
            borderRadius: spacing(10),
            marginVertical: spacing(10),
          }}
          onPress={() => {
            onPressNavigation('AgentsPublisherProperties');
          }}>
          <Image
            style={{
              width: '100%',
              height: spacing(120),
              resizeMode: 'contain',
            }}
            // resizeMode="contain"
            source={require('../../assets/banners/agent.png')}
          />
        </TouchableOpacity>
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
