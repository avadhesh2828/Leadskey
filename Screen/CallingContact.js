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
import TabBar from '../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../Components/textBox';
import {useUserInfo} from '../contexts/userInfo';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  spacing,
} from '../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {Shadow} from 'react-native-shadow-2';
import ConfirmationDialog from '../Components/confirmationDialog';
import Header from '../Components/Header';
import HeaderProperty from '../Components/HeaderProperty';
import {
  getCallCharges,
  getContactListOfProjects,
  getTelecallingProjects,
  storeCallInitiationDetail,
} from '../api/auth';
import Loader from '../Components/loader';
import GlobleStyles from '../Styles/GlobleStyles';
import LinearGradient from 'react-native-linear-gradient';
import {initiateCalls} from '../api/airtelApi';
import {getCallStatus} from '../api/auth';
import {KEY, getData, remove, storeData} from '../util/storage';
import PopupView from '../Components/popup';
import {ActivityIndicator} from 'react-native-paper';
export default function CallingContact(props) {
  const {user} = useUserInfo();
  const {data} = props?.navigation?.state?.params;
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  // const [data, setData] = useState([]);
  const [showDialog, setShowDialog] = React.useState(false);
  const [assignTelecallerList, setAssignTelecallerList] = useState({});
  const [callCharges, setCallCharges] = useState({});
  const [checkCallStatus, setcheckCallStatus] = useState(false);
  // const [correlationId, setCorrelationId] = useState('');
  const [callStatus, setCallStatus] = useState('');

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    getDataDetails();
  }, []);

  useEffect(() => {
    getCallCharges(phone, mpin)
      .then(res => {
        setCallCharges(res?.responseData?.TelCallerCharges);
      })
      .catch(er => {
        console.log('error is', er);
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(async () => {
      let correlation_id = await getData(KEY.ISCALLING);
      let customer_number = await getData(KEY.CUSTOMER_NUMBER);

      getCallStatus(phone, mpin, correlation_id)
        .then(res => {
          setVisible(true);
          if (res?.responseData?.Response) {
            // callStatus !== data?.responseData?.Response
            //   ? setCallStatus(data?.responseData?.Response)
            //   : null;
            setCallStatus(res?.responseData?.Response);
            if (
              res?.responseData?.Response === 'Yes' ||
              res?.responseData?.Response === 'Stopped'
            ) {
              props.navigation.dispatch(
                StackActions.reset({
                  index: 0,
                  actions: [
                    NavigationActions.navigate({
                      routeName: 'MarketingCall',
                      params: {
                        item: {
                          project_id: data?.project_id,
                          project_type: data?.project_type,
                          cust_mobile: customer_number,
                          telecallerItem: data,
                          correlationId: correlation_id,
                        },
                      },
                    }),
                  ],
                }),
              );

              remove(KEY.ISCALLING);
              remove(KEY.CUSTOMER_NUMBER);
              clearInterval(interval);
              setVisible(false);
            }

            // let reProjects = data.responseData?.reprojects || [];
            // reProjects = reProjects.map(item => ({
            //   ...item,
            //   isRealEstate: true,
            // }));
            // // setData([...Projects, ...reProjects]);
            // console.log('getTelecallingProjects', data, Projects, reProjects);
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          console.log('Projects finally bllock');
          setLoading(false);
        });
    }, 5000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  const getCallStatusCheck = async interval => {
    // setLoading(true);
  };

  const getDataDetails = () => {
    remove(KEY.ISCALLING);
    remove(KEY.CUSTOMER_NUMBER);
    setLoading(true);
    const body = {
      phone: phone,
      mpin: mpin,

      property_id: data?.project_id,
      project_type: data?.project_type,
      telecaller_id: data?.telecaller_id,
    };
    getContactListOfProjects(body)
      .then(data => {
        if (data.status) {
          // let reProjects = data.responseData?.reprojects || [];

          // reProjects = reProjects.map(item => ({
          //   ...item,
          //   isRealEstate: true,
          // }));
          // // setData([...Projects, ...reProjects]);
          // console.log('getTelecallingProjects', data, Projects, reProjects);
          setAssignTelecallerList(data.responseData);
          storeData(KEY.CUSTOMER_NUMBER, data.responseData?.mobile_number);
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
        actions: [NavigationActions.navigate({routeName: 'AddProducts'})],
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

  console.log('data?.publisher_id,', data);
  const initiateCallsAPi = (phoneNumber, telecallerPhone) => {
    initiateCalls(phoneNumber, telecallerPhone)
      .then(res => {
        console.log('Airtel Call.........', res);
        storeData(KEY.ISCALLING, res?.data?.correlationId);
        setVisible(true);
        // setCorrelationId(res?.data?.correlationId);
        setcheckCallStatus(true);
        let body = {
          mobile: phone,
          mpin: mpin,
          property_id: data?.project_id,
          property_type: data?.project_type,
          correlation_id: res?.data?.correlationId,
          publisher_id: data?.publisher_id,
        };
        console.log('store-call-initiation_details', body);
        storeCallInitiationDetail(body);
      })
      .catch(er => {
        console.log('Erorrrrrr........', er);
      });
  };

  return isLoading ? (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        height: SCREEN_HEIGHT - 200,
      }}>
      <Loader large />
    </View>
  ) : (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <View
        style={{
          flexDirection: 'row',
          width: '100%',

          zIndex: 99999,

          backgroundColor: colors.background,
          height: spacing(75),
          elevation: 15,
          borderBottomColor: colors.background3,
          borderBottomWidth: 2,
          top: spacing(20),
        }}>
        <View
          style={{
            width: '75%',
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingLeft: 20,
          }}>
          <TouchableOpacity
            onPress={() => {
              props.navigation.dispatch(
                StackActions.reset({
                  index: 0,
                  actions: [
                    NavigationActions.navigate({
                      routeName: 'TelecallerTabs',
                    }),
                  ],
                }),
              );
            }}>
            <Ionicons
              name="chevron-back-outline"
              size={30}
              color={colors.white}
            />
          </TouchableOpacity>

          <Text
            style={{
              fontSize: spacing(18),
              fontWeight: 'bold',
              color: colors.white,
              marginLeft: 10,
            }}>
            {data.project_name}
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
            width: '20%',
          }}>
          <View
            style={{
              // height: "100%",
              // width: '15%',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <TouchableOpacity onPress={onHomePress}>
              <Ionicons name="home" size={24} color={colors.primaryLight} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                props.navigation.navigate('CallsListTelecaller', {item: data})
              }
              style={{marginLeft: spacing(30)}}>
              <Image
                style={{
                  width: 24,
                  height: 24,
                  tintColor: colors.primary,

                  // alignSelf: 'flex-end'
                }}
                resizeMode="contain"
                source={require('../assets/icon_images/directory.png')}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View
          style={{
            flex: 1,

            marginBottom: 15,
            marginTop: 20,
          }}>
          {/* <TouchableOpacity style={{flex:1,flexDirection:'row',alignItems:'flex-start',justifyContent:'flex-start',      marginLeft: spacing(30),}}
       onPress={()=>props.navigation.navigate('CallsListTelecaller',{item:data})}
       >
                <Image
                  style={{
                    width: 30,
                    height: 30,
                    tintColor: colors.primary,
              
                    alignSelf:'flex-start'
                   
                  }}
                  resizeMode="contain"
                  source={require('[]../assets/icon_images/directory.png')}
                />
              </TouchableOpacity> */}
          {/* {assignTelecallerList.length > 0? assignTelecallerList.map((item, index) => ( */}
          {assignTelecallerList && assignTelecallerList?.mobile_number ? (
            <View
              style={{
                flex: 1,
                width: '100%',
                flexDirection: 'column',
                // justifyContent: 'space-between',
                // alignItems: 'center',
                backgroundColor: colors.background3,
                paddingVertical: 10,
                paddingHorizontal: 15,
                marginTop: spacing(15),
                marginHorizontal: spacing(15),
              }}>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}></View>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  // padding: 3,
                  marginTop: spacing(15),
                  marginLeft: 20,
                }}>
                {/* <TouchableOpacity
                  style={{
                    width: '30%',
                    alignContent: 'center',
                    justifyContent: 'center',
                  }}
                  onPress={() => {
                    Linking.canOpenURL(
                      `whatsapp://send?phone=${assignTelecallerList?.mobile_number}&text=${assignTelecallerList?.mobile_number}`,
                    ).then(supported => {
                      if (supported) {
                        Linking.openURL(
                          assignTelecallerList?.mobile_number
                            ? `whatsapp://send?phone=${assignTelecallerList?.mobile_number}&text=${assignTelecallerList?.mobile_number}`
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
                    size={40}
                  />
                </TouchableOpacity> */}
                {/* <View
                  style={{
                    flex: 1,
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    marginLeft: 20,
                  }}> */}
                <Text style={[styles.lableCaller]}>
                  {assignTelecallerList?.mobile_number}
                </Text>
                {/* </View> */}
                <TouchableOpacity
                  onPress={() => {
                    // props.navigation.navigate('MarketingCall',{item:{project_id:data?.project_id,

                    //   project_type:  data?.project_type,
                    //   cust_mobile:assignTelecallerList?.mobile_number,
                    //   telecallerItem:data
                    // }
                    // })
                    // Linking.openURL(`tel:${assignTelecallerList?.mobile_number}`);

                    initiateCallsAPi(
                      assignTelecallerList?.mobile_number,
                      phone,
                      // '7566378836',
                      // '9849549901',
                    );
                  }}
                  style={{
                    width: '20%',
                    alignContent: 'center',
                    justifyContent: 'center',
                    paddingVertical: 10,
                  }}>
                  <FeatherIcon color={colors.green} name="phone" size={30} />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View
              style={{
                flex: 5,
                flexDirection: 'column',
                justifyContent: 'space-around',
                alignItems: 'center',
              }}>
              <Image
                style={{
                  marginTop: spacing(50),
                  width: spacing(100),
                  height: spacing(100),
                  // tintColor: colors.primary,

                  // alignSelf: 'flex-end'
                }}
                resizeMode="contain"
                source={require('../assets/icon_images/face.png')}
              />
              <Text
                style={{
                  fontSize: 16,
                  color: colors.white,
                  fontWeight: '600',
                  marginTop: spacing(30),
                }}>
                No Contacts to this Projects
              </Text>
              <LinearGradient
                start={{x: 0, y: 0}}
                end={{x: 0, y: 1}}
                colors={['#96939e', '#2b263e']}
                style={{
                  marginTop: 30,
                  borderRadius: 20,
                  width: '40%',
                  height: 40,
                  alignContent: 'center',
                  justifyContent: 'center',
                }}>
                <TouchableOpacity
                  style={{
                    width: 'auto',
                    // borderRadius: 5,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // backgroundColor: colors.primary,
                  }}
                  onPress={() =>
                    Linking.openURL(
                      `tel:+91${
                        data?.publisher_mobile ? data?.publisher_mobile : '000'
                      }`,
                    )
                  }>
                  <Text
                    style={{
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: 14,
                      marginRight: spacing(10),
                    }}>
                    Call to Publisher
                  </Text>
                  <FeatherIcon color={colors.green} name="phone" size={20} />
                </TouchableOpacity>
              </LinearGradient>
            </View>
          )}
          {assignTelecallerList && assignTelecallerList?.mobile_number ? (
            <View
              style={{
                marginTop: spacing(20),

                paddingVertical: 10,
                paddingHorizontal: 15,
              }}>
              <Notes
                title={`Hi! Tele caller you will be given ${callCharges?.telecaller_charges} rupees for every pulse.`}
              />
              <Notes
                title={`Every ${callCharges?.pulse} seconds counts as one pulse.`}
              />
              <Notes
                title={`If you give wrong call feedback, and perform poorly, call    charges will be taken from you.`}
              />
              <Notes title="Tele caller registered mobile number should active." />
              <Notes
                title="Click to
                call is two way call. first call will go to the customer, After
                customer pick the call, it will be re directed to your
                registered mobile number, So you need to pick the call to
                discuss with your customer."
              />
              <Notes
                title="Maximum call duration should be
                5min only, after 5 min call will be disconnected
                automatically."
              />
              <Notes
                title="For wrong feedback, call charges will be
                deducted from your wallet."
              />
            </View>
          ) : null}
        </View>
      </ScrollView>

      <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="home2"
          onHomePress={onHomePress}
          onHome2Press={onHome2Press}
          onWalletPress={onWalletPress}
          onProjectsPress={onProjectsPress}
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
      <PopupView
        onRequestClose={() => setVisible(true)}
        visible={visible}
        cardStyle={styles.cardStyle}>
        <Text
          style={[
            styles.tochLabel,
            {
              fontSize: 16,
              fontWeight: '300',
              textAlign: 'center',
              color: 'white',
            },
          ]}>
          {callStatus}
        </Text>

        <Image
          style={{
            height: 110,
            width: 100,
          }}
          resizeMode="contain"
          source={{
            uri: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZDlwbm82aDBtcmM0NzZnNmdjeXU2cXZ0c283MHRzODNiOGhqNDFycSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/L3u0T2DZ3D55srukju/giphy.gif',
          }}
        />
      </PopupView>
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
    fontSize: spacing(30),
    fontWeight: '600',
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
    color: colors.primaryLight,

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

export const Notes = ({title}) => {
  return (
    <View
      style={{
        marginTop: spacing(10),
        flexDirection: 'row',
        // backgroundColor: 'yellow',
        // padding: spacing(10),
      }}>
      <TextBox color="red"> * </TextBox>
      <TextBox color={'white'}>{title}</TextBox>
    </View>
  );
};
