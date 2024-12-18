import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import TabBar from '../../Components/TabBar';
import { NavigationActions, StackActions } from 'react-navigation';
import TextBox from '../../Components/textBox';
import { useUserInfo } from '../../contexts/userInfo';
import { colors, spacing } from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { Shadow } from 'react-native-shadow-2';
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
import onPressTabNavigation from '../../util/navigation';
import { acceptCallsPublisherRequest } from '../../api/auth';
export default function AssignTelecaller(props) {
  const { user } = useUserInfo();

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
          console.log('callers', [...Received, ...Sent]);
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

  function onPressNavigation(screenName) {
    props.navigation.navigate(screenName);
  }

  return (
    <View style={{ flex: 1, width: '100%', backgroundColor: colors.background }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: spacing(10),
        }}>
        <TouchableOpacity
          onPress={() => {
            onPressTabNavigation(props.navigation, 'PublisherTabs');
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>TELEMARKETING</Text>
      </View>
      <ScrollView style={{ flex: 1, width: '100%', marginBottom: 5 }}>
        <View
          style={{
            flex: 1,
            // alignItems: 'center',
            marginBottom: 15,
            marginTop: 20,
          }}>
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
                  props.navigation.navigate('ChooseTeleCaller')
                  // onPressNavigation('TelemarketingProjects');
                }}>
                <Image
                  style={[styles.imageStyle, { tintColor: '#71c837' }]}
                  resizeMode="contain"
                  source={require('../../assets/icon_images/assignTelecaller.png')}
                />
                <TextBox style={[styles.lableText, { paddingLeft: spacing(10) }]}>
                  Assign Telecaller
                </TextBox>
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
                  // onPressNavigation('PublisherRequest');
                }}>
                <Image
                  style={[styles.imageStyle, { tintColor: colors.skyblue }]}
                  resizeMode="contain"
                  source={require('../../assets/icon_images/phone.png')}
                />
                <TextBox style={[styles.lableText, { paddingLeft: spacing(10) }]}>
                  Dedicated No.
                </TextBox>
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
                  onPressNavigation('PublisherRequest');
                }}>
                <Image
                  style={[styles.imageStyle, { tintColor: 'yellow' }]}
                  resizeMode="contain"
                  source={require('../../assets/icon_images/telecallerRequest.png')}
                />
                <TextBox style={[styles.lableText, { paddingLeft: spacing(10) }]}>
                  Telecaller Request
                </TextBox>
              </TouchableOpacity>
            </Shadow>
          </View>
        </View>

        <Text style={styles.telecallerTest}>Assigned Telecallers</Text>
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
                  <TextBox
                    style={[
                      styles.lableCaller,
                      { fontSize: 14, color: colors.gray },
                    ]}>
                    {item?.project_name
                      ? item?.project_name
                      : 'Project' + (index + 1)}
                  </TextBox>
                </View>
                <TouchableOpacity
                  onPress={() =>
                    props.navigation.navigate('CallsListPublisher', { item })
                  }
                  style={{
                    borderWidth: 1,
                    borderColor: colors.gray,
                    borderRadius: spacing(10),
                    flexDirection: 'row',
                    paddingVertical: spacing(8),
                    paddingHorizontal: spacing(10),
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <TextBox style={{ color: colors.gray, fontWeight: 'bold' }}>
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
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%'
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    onPress={() => {
                      setChecked({ ...checked, [index]: !checked[index] });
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
                        color={colors.gray}
                        name="checkbox-active"
                        size={20}
                      />
                    ) : (
                      <Fontisto
                        color={colors.gray}
                        name="checkbox-passive"
                        size={20}
                      />
                    )}
                  </TouchableOpacity>
                  <TextBox style={{ color: colors.gray, fontWeight: 'bold' }}>
                    Activate/Deactive
                  </TextBox>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    //pay salary screen
                  }}
                  style={{
                    borderWidth: 1,
                    borderColor: colors.gray,
                    borderRadius: spacing(10),
                    flexDirection: 'row',
                    paddingVertical: spacing(8),
                    paddingHorizontal: spacing(10),
                    alignItems: 'center',
                    justifyContent: 'center',
                    // alignSelf: 'flex-end',
                  }}>
                  <TextBox style={{ color: colors.gray, fontWeight: 'bold' }}>
                    {/* <Ionicons color={colors.white} name="logo-whatsapp" size={25} />{' '} */}
                    Pay Salary
                  </TextBox>
                </TouchableOpacity>
              </View>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  // padding: 5,
                  marginTop: spacing(15),
                }}>
                {/* <TouchableOpacity>
                  <Image
                    style={{
                      width: spacing(30),
                      height: spacing(30),
                      tintColor: colors.primary,
                    }}
                    resizeMode="contain"
                    source={require('../../assets/icon_images/directory.png')}
                  />
                </TouchableOpacity> */}
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 5,
                    // marginTop: spacing(15),
                    borderWidth: 1,
                    borderColor: colors.gray,
                    borderRadius: 25,
                  }}>
                  <TouchableOpacity
                    // activeOpacity={0.9}
                    // style={styles.touchAcceptStyle}
                    onPress={() => {
                      getCallPublisherAccept(item);
                    }}>
                    <FeatherIcon name="plus" color={colors.green} size={20} />
                    {/* <Text style={[styles.lableText,{fontSize:10}]}>Accepted Calls</Text> */}
                  </TouchableOpacity>
                  <Text
                    style={[
                      styles.lableText,
                      { fontSize: 14, paddingHorizontal: spacing(5) },
                    ]}>
                    Reports
                  </Text>
                  <TouchableOpacity
                    // activeOpacity={0.9}
                    // style={{marginRight: spacing(20)}}
                    onPress={() => {
                      getCallPublisherDispute(item);
                    }}>
                    <FeatherIcon color={colors.red} name="minus" size={20} />
                    {/* <Text style={[styles.lableText,{fontSize:10}]}>Disputes</Text> */}
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    width: '50%',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',

                    // marginTop: spacing(15),
                    // borderWidth: 1,
                    // borderColor: colors.gray,
                    borderRadius: 25,
                    backgroundColor: colors.background,
                    padding: spacing(10),
                  }}>
                  <TouchableOpacity
                    style={{
                      // width: '30%',
                      alignContent: 'center',
                      justifyContent: 'center',
                      borderWidth: 1,
                      borderColor: colors.gray,
                      borderRadius: spacing(50),
                      paddingVertical: spacing(2),
                      paddingHorizontal: spacing(5),
                    }}
                    onPress={() => {
                      Linking.openURL(
                        item?.telecaller_mobile
                          ? `tel:+91${item?.telecaller_mobile}`
                          : 'tel:+91000',
                      );
                    }}>
                    <Ionicons color={colors.gray} name="call" size={20} />
                  </TouchableOpacity>
                  <Text
                    style={[
                      styles.lableText,
                      { fontSize: 14, paddingHorizontal: spacing(5) },
                    ]}>
                    Discuss
                  </Text>
                  <TouchableOpacity
                    style={{
                      // width: '30%',
                      alignContent: 'center',
                      justifyContent: 'center',
                      // borderWidth: 1,
                      // borderColor: colors.whatsApp,
                      borderRadius: spacing(10),
                      // paddingVertical: spacing(2),
                      // paddingHorizontal: spacing(10),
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
                      color={colors.gray}
                      name="logo-whatsapp"
                      size={30}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={GlobleStyles.NoDataScreen}>
            <TextBox style={{ fontSize: 16, color: colors.white }}>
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
    flex: 1,
    // width: SCREEN_WIDTH - 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: spacing(10),
    // marginTop: 20,
  },
  touchStyle: {
    borderRadius: 15,
    backgroundColor: colors.background,
    elevation: 8,
    // width: '40%',
    // height: spacing(60),
    flex: 1,
    // paddingHorizontal: 5,
    justifyContent: 'space-between',
    alignItems: 'center',
    // flexDirection: 'row',
    padding: spacing(10),
  },
  lableText: {
    color: colors.gray,
    fontSize: 12,
  },
  sublabelText: {
    color: colors.white,
    fontSize: 10,
    marginTop: 5,
  },
  imageStyle: {
    width: spacing(30),
    height: spacing(30),
    // tintColor: colors.primary,
  },
  telecallerTest: {
    fontSize: 18,
    color: colors.gray,

    fontWeight: '500',
    // width: '90%',
    // paddingLeft: 20,
    textAlign: 'center',
  },
  tochLabel: {
    color: colors.primary,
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
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  lableCaller: {
    color: colors.gray,
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'left',
  },
  realstateText: {
    fontSize: 16,
    color: colors.white,
    fontWeight: '600',
  },
});
