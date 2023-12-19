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
  checkAgentsSubscription,
  checkPublisherStatus,
  getAllRealEstateAgentsList,
  getInvestmentEarings,
  getPopularRealestateProjects,
  getProfileAgentStatus,
  getPropertyPrice,
  getTelecallerProfile,
} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import {
  colors,
  isAndroid,
  isIos,
  SCREEN_WIDTH,
  spacing,
} from '../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FeatherIcon from 'react-native-vector-icons/Feather';
import ConfirmationDialog from '../Components/confirmationDialog';
import LinearGradient from 'react-native-linear-gradient';
import {Shadow} from 'react-native-shadow-2';
import MyCarousel from '../Components/ParallaxImageSlider';
import SelectionDialog from '../Components/selectionDialog';
import Loader from '../Components/loader';
import onPressTabNavigation from '../util/navigation';
import RealEstateItem from '../Components/RealEstateItem';
import RealEstateAgenstItem from '../Components/RealEstateAgenstItem';
import PacksDialog from '../Components/packsDialog';

export default function Home(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const id = user?.inv_id;
  // console.log('User data is ', user);
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  const [title, setTitle] = useState('hdbdgd');

  const [showDialog, setShowDialog] = React.useState(false);
  const [showSelectionDialog, setShowSelectionDialog] = React.useState(false);
  // let banners_images = [require('../assets/banners/banner01.jpeg'),require('../assets/banners/banner02.jpeg'),require('../assets/banners/banner03.jpeg'),require('../assets/banners/banner01.jpeg'),require('../assets/banners/banner02.jpeg'),require('../assets/banners/banner03.jpeg'),require('../assets/banners/banner02.jpeg'),];

  const [loadingProject, setLoadingProject] = useState(false);
  const [profile, setProfile] = useState({});
  const [realestateData, setRealestateData] = useState([]);
  const [realEstateAgentsData, setRealEstateAgentsData] = useState([]);
  const [realestatePriceData, setRealestatePriceData] = useState([]);
  const [showDialogPack, setShowDialogPack] = useState(false);
  const [pay_type, setPay_type] = useState(1);
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);

  useEffect(() => {
    getDataRealState();
    getAgentsData();
  }, []);

  const getData = () => {
    setLoadingProject(true);
    getInvestmentEarings(phone, mpin)
      .then(data => {
        if (data.status) {
          setData(data.responseData);
          console.log('Projects Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingProject(false);
      });
  };

  const getAgentsData = () => {
    setLoading(true);
    getAllRealEstateAgentsList(phone, mpin)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          let tempData = data?.responseData?.agents?.filter(
            (item, index) => index < 4,
          );
          setRealEstateAgentsData(tempData);
          console.log('getAuthAgentMyProperties', tempData);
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

  const checkAgentsSubscriptionDetails = (onclick = false) => {
    setLoading(true);
    checkAgentsSubscription(phone, mpin)
      .then(data => {
        console.log('data', data);
        if (data?.responseData?.status === 9) {
          renewSubscriptionOfAgent();
        } else {
          props.navigation.navigate('AgentLandingScreen');
        }
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const renewSubscriptionOfAgent = () => {
    setPay_type(9);
    setShowDialogPack(true);
  };

  const getDataRealState = () => {
    setLoadingProject(true);
    getPopularRealestateProjects(phone, mpin)
      .then(async data => {
        if (data.status) {
          setRealestateData(data.responseData);

          // getPriceData(data.responseData)
          // setRealestatePriceData(filterPrice)
          // if(priceArray.length ===  data.responseData.length)
          // {
          //   console.log("priceArray",priceArray)
          // setRealestatePriceData(priceArray)
          // }
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingProject(false);
      });
  };

  const onPressSelectProject = () => {
    setLoadingProject(true);
    getTelecallerProfile(phone, mpin, id)
      .then(data => {
        if (data.status) {
          if (data.responseData === '') {
            setShowDialog(true);
          } else {
            setProfile(data.responseData);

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
        setLoadingProject(false);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  const onPressNavigation = screenName => {
    props.navigation.navigate(screenName);
  };

  const onPressPublisher = () => {
    setLoading(true);
    checkPublisherStatus(phone, mpin)
      .then(data => {
        if (data.status) {
          if (data.responseData === '') {
            setShowDialog(true);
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
        setLoading(false);
      });
  };

  const onPressAgent = () => {
    setLoading(true);
    getProfileAgentStatus(phone, mpin)
      .then(data => {
        console.log('profile', data);
        if (data.status) {
          if (data.responseData?.auth_agent_profile_done === 1) {
            props.navigation.navigate('AgentLandingScreen');
          } else {
            checkAgentsSubscriptionDetails();
          }
        }
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <View
        style={{
          flex: 1,
          width: '100%',
          backgroundColor: colors.background,
          marginTop: isAndroid ? -30 : 0,
        }}>
        <Header {...props} title="Leads Key" />
        <ScrollView style={{flex: 1, width: '100%'}}>
          <View
            style={{
              backgroundColor: colors.background3,
              elevation: 8,
              width: '100%',

              paddingHorizontal: 10,
              paddingVertical: spacing(25),
              // justifyContent: 'flex-start',
              // alignItems: 'center',
              flexDirection: 'row',
              marginVertical: 5,
            }}
            // onPress={() => onPressNavigation(item?.action)}
          >
            <View style={{flex: 1}}>
              <Image
                style={{
                  width: 50,
                  height: 50,
                  alignSelf: 'center',
                  tintColor: colors.gold,
                }}
                source={require('../assets/icon_images/properties.png')}
              />
            </View>
            <View
              style={{
                flexDirection: 'column',
                flex: 3,
                width: '100%',

                justifyContent: 'space-between',
              }}>
              <Text style={styles.telecallerText} numberOfLines={3}>
                Publisher Dashboard
              </Text>
              <Text
                style={[styles.telecallerText, {fontSize: 16}]}
                numberOfLines={3}>
                List Properties & Products
              </Text>
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  alignItems: 'flex-end',
                  width: '90%',
                  marginTop: 10,
                }}
                onPress={() => onPressPublisher()}>
                <View style={styles.languageTab}>
                  <Text
                    style={[
                      styles.tochLabel,
                      {
                        borderColor: colors.homeBackground,
                        paddingHorizontal: spacing(30),
                      },
                    ]}>
                    Go
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={{
              backgroundColor: colors.background,
              elevation: 8,
              width: '100%',

              paddingHorizontal: 10,
              paddingVertical: spacing(25),
              // justifyContent: 'flex-start',
              // alignItems: 'center',
              flexDirection: 'row',
            }}
            // onPress={() => onPressNavigation(item?.action)}
          >
            <View style={{flex: 1}}>
              <Image
                style={{
                  width: 50,
                  height: 50,
                  alignSelf: 'center',
                }}
                resizeMode="contain"
                source={require('../assets/icon_images/telecaller.png')}
              />
            </View>
            <View
              style={{
                flexDirection: 'column',
                flex: 3,
                width: '100%',

                justifyContent: 'space-between',
              }}>
              <Text style={styles.telecallerText} numberOfLines={3}>
                Tele Caller Dashboard
              </Text>
              <Text
                style={[styles.telecallerText, {fontSize: 16}]}
                numberOfLines={3}>
                Telemarketing & Lead Generation
              </Text>
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  alignItems: 'flex-end',
                  width: '90%',
                  marginTop: 10,
                }}
                onPress={() => onPressSelectProject()}>
                <View style={styles.languageTab}>
                  <Text style={styles.tochLabel}>Start Calling</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{
              backgroundColor: colors.background3,
              elevation: 8,
              width: '100%',

              paddingHorizontal: 10,
              paddingVertical: spacing(25),
              // justifyContent: 'flex-start',
              // alignItems: 'center',
              flexDirection: 'row',
              marginVertical: spacing(10),
            }}
            // onPress={() => onPressNavigation(item?.action)}
          >
            <View style={{flex: 1}}>
              <Image
                style={{
                  width: spacing(50),
                  height: spacing(50),
                  alignSelf: 'center',
                  tintColor: colors.gold,
                  resizeMode: 'cover',
                }}
                source={require('../assets/icon_images/commission.png')}
              />
            </View>
            <View
              style={{
                flexDirection: 'column',
                flex: 3,
                width: '100%',

                justifyContent: 'space-between',
              }}>
              <Text style={styles.telecallerText} numberOfLines={3}>
                Agents Dashboard
              </Text>
              <Text
                style={[styles.telecallerText, {fontSize: 16}]}
                numberOfLines={3}>
                Get Leads and Sell Properties
              </Text>
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  alignItems: 'flex-end',
                  width: '90%',
                  marginTop: 10,
                }}
                onPress={() => onPressAgent()}>
                <View style={styles.languageTab}>
                  <Text
                    style={[
                      styles.tochLabel,
                      {
                        borderColor: colors.homeBackground,
                        paddingHorizontal: spacing(30),
                      },
                    ]}>
                    Go
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'column',
              backgroundColor: colors.homeBackground,
              paddingVertical: 10,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
              }}>
              <View>
                <Text style={styles.realstateText}>Realestate Properties</Text>
                <Text style={styles.hurryText}>
                  Hurry! Only a few units left
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => onPressNavigation('RealEstates')}>
                <Text style={[styles.hurryText, {fontWeight: '500'}]}>
                  See all
                </Text>
              </TouchableOpacity>
            </View>
            {loadingProject ? (
              <View style={{flex: 1, justifyContent: 'center'}}>
                <Loader large />
              </View>
            ) : (
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View
                  style={{
                    flexDirection: 'row',

                    marginHorizontal: isIos ? 20 : 5,
                    marginTop: 20,
                    paddingLeft: 5,
                    // paddingRight: spacing(120),
                  }}>
                  {realestateData.map((item, index) => (
                    <RealEstateItem
                      item={item}
                      phone={phone}
                      mpin={mpin}
                      navigation={props.navigation}
                    />
                  ))}
                </View>
              </ScrollView>
            )}
          </View>
          <View
            style={{
              flexDirection: 'column',
              backgroundColor: colors.homeBackground,
              paddingVertical: 10,
              marginTop: spacing(16),
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
              }}>
              <View>
                <Text style={styles.realstateText}>Realestate Agents</Text>
                {/* <Text style={styles.hurryText}>
                  Hurry! Only a few units left
                </Text> */}
              </View>
              <TouchableOpacity
                onPress={() => onPressNavigation('RealEstateAgents')}>
                <Text style={[styles.hurryText, {fontWeight: '500'}]}>
                  See all
                </Text>
              </TouchableOpacity>
            </View>
            {loadingProject ? (
              <View style={{flex: 1, justifyContent: 'center'}}>
                <Loader large />
              </View>
            ) : (
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View
                  style={{
                    flexDirection: 'row',

                    marginHorizontal: isIos ? 20 : 5,
                    marginTop: 20,
                    paddingLeft: 5,
                    // paddingRight: spacing(120),
                  }}>
                  {realEstateAgentsData.map((item, index) => (
                    <RealEstateAgenstItem
                      item={item}
                      phone={phone}
                      mpin={mpin}
                      navigation={props.navigation}
                    />
                  ))}
                </View>
              </ScrollView>
            )}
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
            screen="home"
            // onHomePress={()=>onPressTabNavigation(props.navigation,'Home')}
            onProfilePress={() =>
              onPressTabNavigation(props.navigation, 'Profile')
            }
            onWalletPress={() =>
              onPressTabNavigation(props.navigation, 'Wallet')
            }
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
          confirmText="Continue"
          // hideCancel={true}
          onRequestClose={() => setShowDialog(false)}
          title="Complete Telecaller profile to select projects ."
          onConfirm={() => {
            props.navigation.navigate('AddTelecallerProfile');
            setShowDialog(false);
          }}
        />
        <SelectionDialog
          visible={showSelectionDialog}
          onRequestClose={() => setShowSelectionDialog(false)}
          confirmText="PROCEED"
          hideCancel={true}
          // title={title}
          showIcon={true}
          onConfirm={checked => {
            setShowSelectionDialog(false);
            if (checked == 'first') {
              console.log('checked first is ', checked);
              props.navigation.navigate('TelecallerTabs');
              // props.navigation.dispatch(
              //   StackActions.reset({
              //     index: 0,
              //     actions: [
              //       NavigationActions.navigate({routeName: 'TelecallerTabs'}),
              //     ],
              //   }),
              // );
            } else if (checked == 'second') {
              console.log('checked second is ', checked);
              props.navigation.navigate('PublisherTabs');
              // props.navigation.dispatch(
              //   StackActions.reset({
              //     index: 0,
              //     actions: [
              //       NavigationActions.navigate({routeName: 'PublisherTabs'}),
              //     ],
              //   }),
              // );
            } else {
              console.log('Error in checked  value for redirecting ', checked);
            }
          }}
        />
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
      </View>
    </>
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
    fontSize: 14,
    fontWeight: '300',
    textAlign: 'center',
  },
  telecallerText: {
    fontSize: 18,
    color: colors.primaryLight,

    fontWeight: '400',
    width: '90%',
    paddingLeft: 10,
  },
  languageTab: {
    backgroundColor: colors.background,
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 6,

    // height: 50,

    borderColor: colors.background3,
    borderWidth: 1,
    shadowColor: colors.black,
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  realstateText: {
    fontSize: 18,
    color: colors.black,

    fontWeight: '500',
  },
  hurryText: {
    fontSize: 14,
    color: colors.background3,

    fontWeight: '400',
  },
});
