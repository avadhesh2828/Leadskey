import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import TabBar from '../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../Components/textBox';
import Header from '../Components/Header';
import {
  agentsSubscriptionFee,
  checkAgentsSubscription,
  checkPublisherStatus,
  deleteMyProperty,
  getAdvertisementByPage,
  getAuthAgentEnquiries,
  getInvestmentEarings,
  getProfileAgentStatus,
  getTelecallerProfile,
  getYoutubeVideoList,
  myRealestateProjects,
} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import {
  colors,
  fontSize,
  isIos,
  SCREEN_WIDTH,
  spacing,
} from '../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FeatherIcon from 'react-native-vector-icons/Feather';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import ConfirmationDialog from '../Components/confirmationDialog';
import LinearGradient from 'react-native-linear-gradient';
import {Shadow} from 'react-native-shadow-2';
import MyCarousel from '../Components/ParallaxImageSlider';
import SelectionDialog from '../Components/selectionDialog';
import Loader from '../Components/loader';
import {ActivityIndicator} from 'react-native-paper';
import PopupView from '../Components/popup';
import PacksDialog from '../Components/packsDialog';
import MyCarouselImage from '../Components/ParallaxImageSlider/imageSlider';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

export default function Dashboard(props) {
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const id = user?.inv_id;

  const allLoginTab = [
    {
      name: 'Publisher Dashboard',
      path: require('../assets/icon_images/addProperty.png'),
      action: () => onPressPublisher(),
      tabList: [
        {
          tabName: 'List your Property',
          screenName: 'AddProperty',
          icon: require('../assets/icon_images/addProperty.png'),
        },
        {
          tabName: 'Hire TeleCaller',
          screenName: 'TelemarketingProjects',
          icon: require('../assets/icon_images/supportPublisher.png'),
        },
        {
          tabName: 'Telecaller Requests',
          screenName: 'PublisherRequest',
          icon: require('../assets/icon_images/icon12.png'),
        },
        {
          tabName: 'Agents Requests',
          screenName: 'AgentsPublisherProperties',
          icon: require('../assets/icon_images/icon12.png'),
        },
        {
          tabName: 'Profile',
          screenName: 'AgentProfile',
          icon: require('../assets/icon_images/profile.png'),
        },
      ],
    },

    {
      name: 'Agent Dashboard',
      path: require('../assets/icon_images/telecaller.png'),
      action: () => onPressAgent(),
      tabList: [
        {
          tabName: 'My Properties',
          screenName: 'AgentProperties',
          icon: require('../assets/icon_images/addProperty.png'),
        },
        {
          tabName: 'Buyer Requests',
          screenName: 'AuthAgentEnquiries',
          icon: require('../assets/icon_images/icon12.png'),
        },
        {
          tabName: 'Profile',
          screenName: 'AgentProfile',
          icon: require('../assets/icon_images/profile.png'),
          param: {from: 'home'},
        },
      ],
    },
    {
      name: 'Tele Caller Dashboard',
      path: require('../assets/icon_images/telecaller.png'),
      action: () => onPressTelecaller(),
      tabList: [
        {
          tabName: 'My Properties',
          screenName: 'TelecallerTelemarketingProjects',
          icon: require('../assets/icon_images/addProperty.png'),
        },
        {
          tabName: 'Requests',
          screenName: 'TelecallerRequest',
          icon: require('../assets/icon_images/icon12.png'),
        },
        {
          tabName: 'Earnings',
          screenName: 'TelecallerEarnings',
          icon: require('../assets/icon_images/ruppe.png'),
        },
        {
          tabName: 'Profile',
          screenName: 'AddTelecallerProfile',
          icon: require('../assets/icon_images/profile.png'),
        },
      ],
    },

    {
      name: 'Goto Home',
      path: require('../assets/icon_images/telecaller.png'),
      action: () => onPressAgent(),
      detailsList: [],
    },
  ];

  const [showDialog, setShowDialog] = useState(false);
  const [showDialogPack, setShowDialogPack] = useState(false);

  const [profile, setProfile] = useState({});
  const [loadingPage, setLoadingPage] = useState(false);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [selectedPopup, setSelectedPopup] = useState([
    {
      id: 0,
      active: false,
    },
    {
      id: 1,
      active: false,
    },
    {
      id: 2,
      active: false,
    },
  ]);

  const [videoList, setVideoList] = useState([]);
  const [pay_type, setPay_type] = useState(1);
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);
  const [adsList, setAdsList] = useState([]);
  const [propertyData, setPropertyData] = useState([]);
  const [showPropertyDialog, setShowPropertyDialog] = useState(false);

  useEffect(() => {
    setLoadingPage(true);
    getAdvertisementByPage({
      page_id: 5,
    })
      .then(data => {
        if (data?.status) {
          setAdsList(data?.responseData);
          // setFatherName(data.responseData.father_name);
          // setEmail(data.responseData.email);
          // setAddress(data.responseData.address);
          console.log('Youtube Video of user ', data);
        }
      })
      .catch(er => {
        console.log('Error', er);
      })
      .finally(() => {
        console.log('Youtube Video finally bllock');
        setLoadingPage(false);
      });
  }, []);

  useEffect(() => {
    checkPublisherProfileStatus();
    checkAgentProfileStatus();
    checkTelecallerProfileStatus();
    onGetPacks();
  }, []);

  const onGetPacks = () => {
    setLoadingPacks(true);
    agentsSubscriptionFee(phone, mpin)
      .then(data => {
        if (data.status === true) {
          console.log('packs value is ', data);
          setPacks(data.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingPacks(false);
      });
  };

  useEffect(() => {
    setLoadingPage(true);
    getYoutubeVideoList('pb')
      .then(data => {
        if (data.status) {
          setVideoList(data.responseData);
          // setFatherName(data.responseData.father_name);
          // setEmail(data.responseData.email);
          // setAddress(data.responseData.address);
          console.log('Youtube Video of user ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Youtube Video finally bllock');
        setLoadingPage(false);
      });
  }, []);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoadingPage(true);
    myRealestateProjects(phone, mpin)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setPropertyData(data.responseData);
          console.log('myRealestateProjects', data);
          // setFilterList([...Projects, ...reProjects]);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoadingPage(false);
      });
  };

  const onPressNavigation = screenName => {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: screenName})],
      }),
    );
  };

  const onChangePop = (index, value) => {
    let tempObj = [...selectedPopup];
    console.log('Before ', tempObj);
    tempObj[index]['active'] = value;
    console.log('after ', tempObj);
    setSelectedPopup(tempObj);
  };

  const checkTelecallerProfileStatus = () => {
    setLoadingPage(true);
    getTelecallerProfile(phone, mpin, id)
      .then(data => {
        if (data?.responseData !== '') {
          setShowDialog(true);
          onChangePop(2, true);
        }
        // else if (data?.responseData !== 'No') {
        //   setShowDialog(true);
        //   onChangePop(2, true);
        // }
        else {
          onChangePop(2, false);
        }
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoadingPage(false);
      });
  };

  const checkPublisherProfileStatus = () => {
    setLoadingPage(true);
    checkPublisherStatus(phone, mpin)
      .then(data => {
        console.log('data', data);
        if (data.responseData !== 'No') {
          setShowDialog(true);
          onChangePop(0, true);
        } else {
          onChangePop(0, false);
        }
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoadingPage(false);
      });
  };

  const checkAgentProfileStatus = () => {
    setLoadingPage(true);
    getProfileAgentStatus(phone, mpin)
      .then(data => {
        if (data.status) {
          if (data?.responseData?.auth_agent_profile_done === 1) {
            onChangePop(1, true);
            checkAgentsSubscriptionDetails();
          } else {
            onChangePop(1, false);
          }
        }
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoadingPage(false);
      });
  };

  const checkAgentsSubscriptionDetails = (onclick = false) => {
    setLoadingPage(true);
    checkAgentsSubscription(phone, mpin)
      .then(data => {
        console.log('data', data);
        if (data?.responseData?.status === 9) {
          onChangePop(1, false);
          onclick ? renewSubscriptionOfAgent() : null;
        } else {
          onclick ? props.navigation.navigate('AgentLandingScreen') : null;
          onChangePop(1, true);
        }
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoadingPage(false);
      });
  };

  const renewSubscriptionOfAgent = () => {
    // setSelectedItem(item);

    // Publish button funcality
    setPay_type(9);
    setShowDialogPack(true);
  };

  const onPressTelecaller = initial => {
    setLoadingPage(true);
    getTelecallerProfile(phone, mpin, id)
      .then(data => {
        if (data.status || initial) {
          if (data.responseData === '') {
            setShowDialog(true);
            props.navigation.navigate('AddTelecallerProfile');
            // onChangePop(2, true);
            // if (initial) {
            //   console.log('initial', initial);
            //   return;
            // }
          } else {
            setProfile(data.responseData);
            console.log('Profile Data  ', profile);
            if (data.responseData?.fee_paid === 'Yes') {
              props.navigation.navigate('TelecallerTabs');
            } else if (
              data.responseData?.fee_paid === 'No' ||
              data.responseData?.fee_paid === null
            ) {
              props.navigation.navigate('TelecallerSubscriptionFeeScreen');
              console.log(
                'Please pay fees ',
                data.responseData?.fee_paid,
                data.responseData?.fee_amount,
              );
            }
          }
        } else {
          props.navigation.navigate('AddTelecallerProfile');
        }
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoadingPage(false);
      });
  };

  const onPressPublisher = () => {
    setLoadingPage(true);
    checkPublisherStatus(phone, mpin)
      .then(data => {
        if (data.status) {
          if (data.responseData === '') {
            setShowDialog(true);
            // onChangePop(0, true);
            props.navigation.navigate('PublisherProperty');
          } else {
            // setProfile(data.responseData);
            console.log('Profile Data  ', profile);
            if (data.responseData === 'Yes') {
              props.navigation.navigate('PublisherTabs');
            } else if (
              data.responseData === 'No' ||
              data.responseData === null
            ) {
              props.navigation.navigate('PublisherProperty');
              console.log('Please pay fees ', data.responseData);
            }
          }
        } else {
          props.navigation.navigate('PublisherProperty');
        }
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoadingPage(false);
      });
  };

  const onPressAgent = () => {
    setLoadingPage(true);
    getProfileAgentStatus(phone, mpin)
      .then(data => {
        console.log('profile', data);
        if (data.status) {
          if (data.responseData?.auth_agent_profile_done === 1) {
            checkAgentsSubscriptionDetails(true);
          } else {
            props.navigation.navigate('AgentProfile');
            console.log('Please pay fees ', data.responseData);
          }
        }
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoadingPage(false);
      });
  };

  const openPopup = index => {
    console.log(index);
    setIndex(index);
    setVisible(true);
  };

  const deleteProperties = () => {
    setShowPropertyDialog(false);
    props?.navigation.navigate('MyProperties');
  };

  const onEditProperty = () => {
    setVisible(false);
    setShowPropertyDialog(false);
    let screen = propertyData[propertyData?.length - 1]?.property_type;
    props.navigation.navigate(screen, {
      projectId: propertyData[propertyData?.length - 1]?.id,
    });
  };

  return (
    <>
      {loadingPage ? (
        <View
          style={{
            flex: 1,
            width: '100%',
            alignContent: 'center',
            justifyContent: 'center',
            height: 40,
            backgroundColor: colors.background,
          }}>
          <ActivityIndicator
            size={'large'}
            color={colors.primary}></ActivityIndicator>
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            width: '100%',
            backgroundColor: colors.background,
            paddingTop: isIos ? 20 : 0,
            marginTop: isIos ? 0 : -20,
          }}>
          <ScrollView style={{flex: 1, width: '100%'}}>
            <View
              style={{
                flex: 1,
                marginBottom: 15,
                marginHorizontal: spacing(20),
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  width: '100%',
                  paddingLeft: 10,
                  paddingRight: 20,
                }}>
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Image
                    style={{width: 80, height: 80, marginLeft: 20}}
                    resizeMode="center"
                    source={require('../assets/logo.png')}
                  />
                </View>
                <TouchableOpacity
                  onPress={() => props.navigation.navigate('Home')}>
                  <MCIcon
                    color={'#ff3300'}
                    name="home-circle-outline"
                    size={50}
                    style={{
                      marginTop: spacing(20),
                    }}
                  />
                  {/* <Text
                    style={[
                      styles.tochLabel,
                      {fontWeight: '500', color: colors.white},
                    ]}>
                    English
                  </Text>
                  <Image
                    style={{
                      width: 20,
                      height: 20,
                      tintColor: colors.white,
                    }}
                    resizeMode="contain"
                    source={require('../assets/icon_images/arrowDown.png')}
                  /> */}
                </TouchableOpacity>
              </View>

              <View
                style={{
                  margin: 10,
                  width: SCREEN_WIDTH - 60,
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <TouchableOpacity
                  activeOpacity={0.9}
                  style={{
                    borderRadius: 15,
                    // elevation: 8,
                    width: SCREEN_WIDTH - 60,
                    padding: spacing(10),

                    justifyContent: 'flex-start',
                    // alignItems: 'center',
                    flexDirection: 'column',
                    marginVertical: spacing(10),
                    borderWidth: spacing(1),
                    borderColor: colors.background3,
                  }}
                  onPress={() => props.navigation.navigate('RealEstateAgents')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      marginLeft: 5,
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <Image
                      style={{
                        width: spacing(30),
                        height: spacing(30),
                        tintColor: colors.white,
                      }}
                      // resizeMode="contain"
                      source={require('../assets/icon_images/agent.png')}
                    />
                    <TextBox style={{fontSize: 20}}>
                      {'Realestate Agents'}
                    </TextBox>
                    <Ionicons color={colors.white} name="search" size={30} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.9}
                  style={{
                    borderRadius: 15,
                    // elevation: 8,
                    width: SCREEN_WIDTH - 60,
                    padding: spacing(10),

                    justifyContent: 'flex-start',
                    // alignItems: 'center',
                    flexDirection: 'column',
                    marginVertical: spacing(10),
                    borderWidth: spacing(1),
                    borderColor: colors.background3,
                  }}
                  onPress={() => props.navigation.navigate('RealEstates')}>
                  <View
                    style={{
                      flexDirection: 'row',
                      marginLeft: 5,
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <Image
                      style={{
                        width: spacing(30),
                        height: spacing(30),
                        tintColor: colors.white,
                      }}
                      // resizeMode="contain"
                      source={require('../assets/icon_images/homeProperty.png')}
                    />
                    <TextBox style={{fontSize: 20}} textAlign="left">
                      {'Realestate Properties'}
                    </TextBox>
                    <Ionicons color={colors.white} name="search" size={30} />
                  </View>
                </TouchableOpacity>
              </View>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                }}>
                <Image
                  style={{
                    width: spacing(60),
                    height: spacing(60),
                  }}
                  resizeMode="contain"
                  source={require('../assets/icon_images/goto.png')}
                />
                <TextBox
                  style={{
                    fontSize: 18,
                    color: colors.green,
                    fontWeight: 'bold',
                  }}>
                  {'Navigation'}
                </TextBox>
              </View>
              <View
                style={{
                  borderRadius: 15,
                  // elevation: 8,
                  width: SCREEN_WIDTH - 60,

                  justifyContent: 'flex-start',
                  // alignItems: 'center',
                  flexDirection: 'column',
                  // marginVertical: spacing(10),
                  borderWidth: spacing(1),
                  borderColor: colors.background3,
                }}>
                {allLoginTab?.map((item, index) => (
                  <View
                    style={{
                      flexDirection: 'row',
                      marginBottom: spacing(
                        allLoginTab?.length - 1 === index ? 0 : 10,
                      ),
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottomWidth: spacing(1),
                      borderBottomColor:
                        allLoginTab?.length - 1 === index
                          ? colors.background
                          : colors.background3,
                      padding: spacing(10),
                    }}
                    key={index}>
                    <View style={{flex: 2}}>
                      <TextBox style={styles.mainHeading}>{item?.name}</TextBox>
                      {!selectedPopup[index]?.active ? (
                        allLoginTab.length - 1 === index ? null : (
                          <TextBox
                            style={{color: colors.primary, marginLeft: 10}}
                            textAlign="right">
                            {'Complete Profile to access'}
                          </TextBox>
                        )
                      ) : null}
                    </View>

                    <View
                      style={{
                        flex: 1,
                        flexDirection: 'row',
                        justifyContent: 'flex-end',
                        alignItems: 'center',
                      }}>
                      {selectedPopup[index]?.active ? (
                        <TextBox
                          style={{
                            color: colors.green,
                            fontSize: 14,
                            marginRight: spacing(12),
                          }}>
                          {'Active'}
                        </TextBox>
                      ) : null}
                      {allLoginTab?.length - 1 === index ? (
                        <TouchableOpacity
                          onPress={() => props.navigation.navigate('Home')}>
                          <MCIcon
                            color={'#ff3300'}
                            name="home-circle-outline"
                            size={40}
                          />
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity onPress={() => openPopup(index)}>
                          <MCIcon
                            color={colors.white}
                            name="dots-vertical"
                            size={30}
                          />
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            </View>
            <View
              style={{
                width: '100%',
                marginTop: 10,
                // marginBottom: 20,
                flexDirection: 'row',
                borderRadius: spacing(20),
              }}>
              {console.log('videoList', videoList)}
              {!loadingPage ? <MyCarouselImage adsList={adsList} /> : null}
            </View>
          </ScrollView>
          <PopupView
            onRequestClose={() => setVisible(false)}
            visible={visible}
            cardStyle={styles.cardStyle}>
            <PopupList
              data={allLoginTab[index]}
              navigation={props?.navigation}
              onRequestClose={value => setVisible(value)}
              selectedPopup={selectedPopup}
              itemIndex={index}
              props={props}
              propertyData={propertyData}
              deleteProperties={deleteProperties}
              showPropertyDialog={showPropertyDialog}
              setShowPropertyDialog={value => setShowPropertyDialog(value)}
            />
          </PopupView>
        </View>
      )}
      <PacksDialog
        visible={showDialogPack}
        onRequestClose={() => setShowDialogPack(false)}
        confirmText="Close"
        hideCancel={true}
        title={'Select Package'}
        // refetchData={item}
        // pr_id={item?.id}
        // cat_id={item?.category_id}
        loadingPacks={loadingPacks}
        packs={packs}
        pay_type={pay_type}
        isAgents={true}
        // setShowDialog={setShowDialog}
        onConfirm={() => {
          setShowDialogPack(false);
        }}
        navigation={props.navigation}
      />
      <ConfirmationDialog
        visible={showPropertyDialog}
        confirmText="Complete"
        cancelText="Delete"
        onRequestClose={() => setShowPropertyDialog(false)}
        title="One property pending. complete that or delete to add new one"
        onCancel={() => {
          deleteProperties();
        }}
        onConfirm={() => {
          onEditProperty();
        }}
      />
    </>
  );
}

export const PopupList = ({
  data,
  navigation,
  onRequestClose,
  selectedPopup,
  itemIndex,
  props,
  propertyData,
  showPropertyDialog,
  setShowPropertyDialog,
  deleteProperties,
}) => {
  return (
    <>
      <TouchableOpacity
        onPress={() => onRequestClose(false)}
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: SCREEN_WIDTH - 60,
          paddingHorizontal: spacing(8),
          marginTop: spacing(-10),
        }}>
        <TextBox style={styles.mainHeading}>{data?.name}</TextBox>

        <MCIcon color={'#ff3300'} name="close" size={40} />
      </TouchableOpacity>
      <View
        style={{
          borderRadius: 15,
          // elevation: 8,
          width: SCREEN_WIDTH - 60,

          justifyContent: 'flex-start',
          // alignItems: 'center',
          flexDirection: 'column',
          marginVertical: spacing(10),
          borderTopWidth: spacing(1),
          borderTopColor: colors.white,
          borderBottomWidth: spacing(1),
          borderBottomColor: colors.white,
        }}>
        {data?.tabList?.map((item, index) =>
          itemIndex === 0 && data?.tabList?.length - 1 === index ? null : (
            <TouchableOpacity
              onPress={() => {
                onRequestClose(false),
                  item?.tabName === 'List your Property' &&
                  propertyData.length > 0 &&
                  !propertyData[propertyData?.length - 1]?.image1
                    ? setShowPropertyDialog(true)
                    : navigation.navigate(item?.screenName, item?.param);
              }}
              disabled={
                (itemIndex === 0 && index == 0) ||
                data?.tabList?.length - 1 === index
                  ? false
                  : !selectedPopup[itemIndex]?.active
              }
              style={{
                flexDirection: 'row',
                marginBottom: spacing(10),
                justifyContent: 'flex-start',
                alignItems: 'center',

                padding: spacing(10),
              }}
              key={index}>
              <Image
                style={{
                  width: spacing(20),
                  height: spacing(20),
                  tintColor:
                    (itemIndex === 0 && index == 0) ||
                    data?.tabList?.length - 1 === index
                      ? colors.white
                      : !selectedPopup[itemIndex]?.active
                      ? '#9294a0'
                      : colors.white,
                  marginRight: spacing(20),
                }}
                resizeMode="contain"
                source={item?.icon}
              />

              <TextBox
                style={{
                  color:
                    (itemIndex === 0 && index == 0) ||
                    data?.tabList?.length - 1 === index
                      ? colors.white
                      : !selectedPopup[itemIndex]?.active
                      ? '#9294a0'
                      : colors.white,
                  fontSize: 18,

                  fontWeight: '500',
                  marginLeft: 10,
                }}>
                {item?.tabName}
              </TextBox>
            </TouchableOpacity>
          ),
        )}
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: SCREEN_WIDTH - 60,
          paddingHorizontal: spacing(8),
          marginBottom: spacing(-10),
          marginRight: spacing(20),
        }}>
        <TextBox style={styles.mainHeading}>{'Goto Dashboard'}</TextBox>

        <TouchableOpacity
          onPress={() => {
            onRequestClose(false), data?.action();
          }}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            style={{
              width: spacing(25),
              height: spacing(25),
              tintColor: '#ff3300',
            }}
            source={require('../assets/icon_images/dashboard.png')}
          />
        </TouchableOpacity>
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  lableText: {
    fontSize: 30,
    color: colors.primaryLight,
    textAlign: 'right',
    fontWeight: '400',
  },
  priceText: {
    fontSize: 40,
    fontWeight: '400',
    color: colors.primaryLight,
    textAlign: 'right',
  },
  lookingForLabel: {
    color: colors.white,
    fontSize: 20,
    paddingTop: 5,
    textAlign: 'left',
    fontWeight: '400',
  },
  tochLabel: {
    color: colors.primaryLight,
    fontSize: 14,
    paddingVertical: 3,
    // textAlign: 'left',
    fontWeight: '500',
    marginLeft: 10,
  },
  mainHeading: {
    color: colors.white,
    fontSize: 18,

    // textAlign: 'left',
    fontWeight: '500',
    marginLeft: 10,
  },
  languageTab: {
    flexDirection: 'row',
    backgroundColor: colors.background3,
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 5,
    width: '40%',
    marginTop: 20,
    height: 50,
    marginRight: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: colors.background,
    borderWidth: 5,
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
