import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import TabBar from '../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../Components/textBox';
import Header from '../Components/Header';
import {
  agentsSubscriptionFee,
  checkAgentsSubscription,
  checkPublisherStatus,
  getAdvertisementByPage,
  getAllRealEstateAgentsList,
  getAllRealEstateProductsList,
  getInvestmentEarings,
  getPopularRealestateProjects,
  getProfileAgentStatus,
  getPropertyPrice,
  getTelecallerProfile,
  getYoutubeVideoList,
  realEstateList,
  realEstateServicesList,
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
import MyCarouselImage from '../Components/ParallaxImageSlider/imageSlider';
import RealEstateServicesItem from '../Components/RealEstateServicesItem';
import {ActivityIndicator} from 'react-native-paper';
import RealEstateProductsItem from '../Components/RealEstateProductsItem';
import ImagePopup from '../Components/ImagePopup';
import BottomSheetFilterComponent from '../Components/FilterSheet';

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
  const [realestateServicesData, setRealestateServicesData] = useState([]);
  const [realestateProductsData, setRealestateProductsData] = useState([]);

  const [showDialogPack, setShowDialogPack] = useState(false);
  const [pay_type, setPay_type] = useState(1);
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);
  const [adsList, setAdsList] = useState([]);
  const [adsList2, setAdsList2] = useState([]);
  const [videoList, setVideoList] = useState([]);
  const [showAgentProfilePopup, setShowAgentProfilePopup] = useState(false);

  useEffect(() => {
    setLoading(true);
    getAdvertisementByPage({
      page_id: 6,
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
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setLoading(true);
    getAdvertisementByPage({
      page_id: 5,
    })
      .then(data => {
        if (data?.status) {
          setAdsList2(data?.responseData);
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
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    getDataRealState();
    getAgentsData();
    getProductsData();
    getDataRealStateServices();
    onGetPacks();
    checkAgentProfileStatus();
  }, []);

  useEffect(() => {
    console.log('Youtube Video ', 'mn');
    setLoading(true);
    getYoutubeVideoList('mn')
      .then(data => {
        if (data.status) {
          setVideoList(data?.responseData);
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
        setLoading(false);
      });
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

  const checkAgentProfileStatus = () => {
    setLoading(true);
    getProfileAgentStatus(phone, mpin)
      .then(data => {
        console.log('profile', data);
        if (data.status) {
          if (data.responseData?.auth_agent_profile_done === 0) {
            setShowAgentProfilePopup(true);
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

  const renewSubscriptionOfAgent = () => {
    setPay_type(9);
    setShowDialogPack(true);
  };

  const getDataRealState = () => {
    setLoadingProject(true);
    realEstateList(phone, mpin)
      .then(async data => {
        if (data.status) {
          let tempData = data?.responseData?.filter((item, index) => index < 4);

          setRealestateData(tempData);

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

  const getDataRealStateServices = () => {
    setLoadingProject(true);
    realEstateServicesList(phone, mpin)
      .then(async data => {
        if (data.status) {
          let tempData = data?.responseData?.filter((item, index) => index < 4);

          setRealestateServicesData(tempData);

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

  const getProductsData = () => {
    setLoading(true);
    getAllRealEstateProductsList(phone, mpin)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          let tempData = data?.responseData?.products?.filter(
            (item, index) => index < 4,
          );
          setRealestateProductsData(tempData);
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

  const onPressNavigation = screenName => {
    props.navigation.navigate(screenName);
  };

  const onPressPublisher = screenName => {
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
        setLoading(false);
      });
  };

  return (
    <SafeAreaView style={{flex:1}}>
        {/* <BottomSheetFilterComponent/> */}

      <View
        style={{
          flex: 1,
          width: '100%',
          height:'100%',
          backgroundColor: colors.homeBackground,
          marginTop: isAndroid ? -30 : 0,
        }}>
        <Header {...props} title="Leads Key" />
        <ScrollView contentContainerStyle={{flexGrow: 1}} style={{flex: 1, width: '100%', height:'100%'}}>

          <View
            style={{
              backgroundColor: colors.background3,

              paddingHorizontal: 10,
              paddingVertical: spacing(25),
              justifyContent: 'space-between',
              alignItems: 'center',
              flexDirection: 'row',
              marginTop: 5,
            }}
            // onPress={() => onPressNavigation(item?.action)}
          >
            <TouchableOpacity
              onPress={() => onPressPublisher()}
              style={styles.tabButton}>
              <Image
                style={styles.tabIcon}
                source={require('../assets/icon_images/publisherHome.png')}
                resizeMode="contain"
              />
              <Text style={styles.telecallerText} numberOfLines={3}>
                Owner/Seller Dashboard
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onPressAgent()}
              style={styles.tabButton}>
              <Image
                style={styles.tabIcon}
                source={require('../assets/icon_images/agentHome.png')}
              />
              <Text style={styles.telecallerText} numberOfLines={3}>
                Agents Dashboard
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onPressSelectProject()}
              style={styles.tabButton}>
              <Image
                style={styles.tabIcon}
                source={require('../assets/icon_images/telecallerHome.png')}
              />
              <Text style={styles.telecallerText} numberOfLines={3}>
                Telecaller Dashboard
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                onPressTabNavigation(props.navigation, 'ShareAndEarnUser')
              }
              style={styles.tabButton}>
              <Image
                style={styles.tabIcon}
                source={require('../assets/icon_images/share&earnHome.png')}
              />
              <Text style={styles.telecallerText} numberOfLines={3}>
                Share & Earn
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              backgroundColor: colors.background3,

              justifyContent: 'space-between',
              alignItems: 'center',
              flexDirection: 'row',
              marginBottom: 10,
              paddingBottom: 10,
            }}
            // onPress={() => onPressNavigation(item?.action)}
          >
            <TouchableOpacity
              onPress={() =>
                onPressTabNavigation(props.navigation, 'RealEstates')
              }
              style={styles.tabButton}>
              <Image
                style={[styles.tabIcon, {tintColor: colors.gray}]}
                source={require('../assets/icon_images/property.png')}
              />
              <Text style={styles.telecallerText} numberOfLines={3}>
                Realestate Properties
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onPressNavigation('RealEstateAgents')}
              style={styles.tabButton}>
              <Image
                style={[styles.tabIcon, {tintColor: colors.gray}]}
                source={require('../assets/icon_images/real-estate-agent.png')}
              />
              <Text style={styles.telecallerText} numberOfLines={3}>
                Realestate Agents
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                onPressTabNavigation(props.navigation, 'ProductsShowCase')
              }
              style={styles.tabButton}>
              <Image
                style={[styles.tabIcon, {tintColor: colors.gray}]}
                source={require('../assets/icon_images/box.png')}
              />
              <Text style={styles.telecallerText} numberOfLines={3}>
                Products & Dealerships
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onPressTabNavigation(props.navigation, 'Services')}
              style={styles.tabButton}>
              <Image
                style={[styles.tabIcon, {tintColor: colors.gray}]}
                source={require('../assets/icon_images/appointment.png')}
              />
              <Text style={styles.telecallerText} numberOfLines={3}>
                Services & Appointments
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: 'column',
              backgroundColor: colors.homeBackground,
              marginVertical: 10,
            }}>
            {!isLoading ? <MyCarouselImage adsList={adsList} /> : null}
            {/* {!isLoading ?
              
              <MyCarousel videoList={videoList} /> : null} */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
                marginTop: spacing(30),
              }}>
              {realestateData?.length > 0 ? (
                <>
                  <View>
                    <Text style={styles.realstateText}>
                      Realestate Properties
                    </Text>

                    {/* <Text style={styles.hurryText}>
                  Hurry! Only a few units left
                </Text> */}
                  </View>
                  <TouchableOpacity
                    onPress={() => onPressNavigation('RealEstates')}>
                    <Text style={[styles.hurryText, {fontWeight: '500'}]}>
                      See all
                    </Text>
                  </TouchableOpacity>
                </>
              ) : null}
            </View>
            {loadingProject ? (
              <ActivityIndicator
                size={'large'}
                color={colors.primary}></ActivityIndicator>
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
              // marginTop: spacing(16),
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
              }}>
              {realEstateAgentsData?.length > 0 ? (
                <>
                  <View>
                    <Text style={styles.realstateText}>Realestate Agents</Text>

                    {/* <Text style={styles.hurryText}>
                  Hurry! Only a few units left
                </Text> */}
                  </View>
                  <TouchableOpacity
                    onPress={() => onPressNavigation('RealEstateAgents')}>
                    <Text style={[styles.hurryText, {fontWeight: '700'}]}>
                      See all
                    </Text>
                  </TouchableOpacity>
                </>
              ) : null}
            </View>
            {loadingProject ? (
              <ActivityIndicator
                size={'large'}
                color={colors.primary}></ActivityIndicator>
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
          <View
            style={{
              flexDirection: 'column',
              backgroundColor: colors.homeBackground,
            }}>
            {!isLoading ? <MyCarouselImage adsList={adsList2} /> : null}
            {/* {!isLoading ?
              
              <MyCarousel videoList={videoList} /> : null} */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
                marginTop: spacing(30),
              }}>
              {realestateServicesData?.length > 0 ? (
                <>
                  <View>
                    <Text style={styles.realstateText}>Services</Text>

                    {/* <Text style={styles.hurryText}>
                  Hurry! Only a few units left
                </Text> */}
                  </View>
                  <TouchableOpacity
                    onPress={() => onPressNavigation('Services')}>
                    <Text style={[styles.hurryText, {fontWeight: '500'}]}>
                      See all
                    </Text>
                  </TouchableOpacity>
                </>
              ) : null}
            </View>
            {loadingProject ? (
              <ActivityIndicator
                size={'large'}
                color={colors.primary}></ActivityIndicator>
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
                  {realestateServicesData.map((item, index) => (
                    <RealEstateServicesItem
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
            }}>
            {/* {!isLoading ?
              
              <MyCarousel videoList={videoList} /> : null} */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
                marginTop: spacing(30),
              }}>
              {realestateProductsData?.length > 0 ? (
                <>
                  <View>
                    <Text style={styles.realstateText}>Products</Text>

                    {/* <Text style={styles.hurryText}>
                  Hurry! Only a few units left
                </Text> */}
                  </View>
                  <TouchableOpacity
                    onPress={() => onPressNavigation('ProductsShowCase')}>
                    <Text style={[styles.hurryText, {fontWeight: '500'}]}>
                      See all
                    </Text>
                  </TouchableOpacity>
                </>
              ) : null}
            </View>

            {loadingProject ? (
              <ActivityIndicator
                size={'large'}
                color={colors.primary}></ActivityIndicator>
            ) : (
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View
                  style={{
                    flexDirection: 'row',

                    marginHorizontal: isIos ? 20 : 5,
                    marginTop: 20,
                    paddingLeft: 5,
                    paddingBottom: spacing(30),
                    // paddingRight: spacing(120),
                  }}>
                  {realestateProductsData?.map((item, index) => (
                    <RealEstateProductsItem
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
          confirmText="Continue"
          // hideCancel={true}
          onRequestClose={() => setShowDialog(false)}
          title="Complete Telecaller profile to select projects ."
          onConfirm={() => {
            props.navigation.navigate('AddTelecallerProfile');
            setShowDialog(false);
          }}
        />
        <ImagePopup
          visible={showAgentProfilePopup}
          onRequestClose={() => setShowAgentProfilePopup(false)}
          onConfirm={() => {
            setShowAgentProfilePopup(false);
            props.navigation.navigate('AgentProfile');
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
    </SafeAreaView>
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
    fontSize: 12,
    color: colors.lightGray,
    fontWeight: '400',
    textAlign: 'center',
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
    fontSize: 14,
    color: colors.black,

    fontWeight: '700',
  },
  hurryText: {
    fontSize: 12,
    color: colors.background3,

    fontWeight: '400',
  },
  tabIcon: {
    width: spacing(45),
    height: spacing(35),
    resizeMode: 'contain',
  },
  tabButton: {
    width: '25%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing(5),
  },
});
