import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../Components/textBox';
import {getAdvertisementByPage, getYoutubeVideoList} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import {colors, SCREEN_WIDTH, spacing} from '../constants/appStyles';
import MyCarouselImage from '../Components/ParallaxImageSlider/imageSlider';
import MCIcon from 'react-native-vector-icons/MaterialIcons';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
export default function Landing(props) {
  const {user} = useUserInfo();

  const [videoList, setVideoList] = useState([]);
  const [adsList, setAdsList] = useState([]);

  const [loadingPage, setLoadingPage] = useState(false);

  const allLoginTab = [
    {
      name: 'Hire Tele caller/Lead generator',
      path: require('../assets/icon_images/telecaller.png'),
      action: 'Home',
    },
    {
      name: 'Earn by  Tele calling /Leads',
      path: require('../assets/icon_images/userGroups.png'),
      action: 'Home',
    },
    {
      name: 'Add your property to get leads',
      path: require('../assets/icon_images/addProperty.png'),
      action: 'Home',
    },
    {
      name: 'Search properties to buy',
      path: require('../assets/icon_images/house.png'),
      action: 'Home',
    },
  ];

  useEffect(() => {
    console.log('Youtube Video ', 'mn');
    setLoadingPage(true);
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
        setLoadingPage(false);
      });
  }, []);

  useEffect(() => {
    setLoadingPage(true);
    getAdvertisementByPage({
      page_id: 1,
    })
      .then(data => {
        if (data.status) {
          setAdsList(data?.responseData);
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

  const onPressNavigation = screenName => {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: screenName})],
      }),
    );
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
            // paddingTop: 20,
          }}>
          <ScrollView style={{flex: 1, width: '100%'}}>
            <View style={{flex: 1, alignItems: 'center', marginBottom: 15}}>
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
                    style={{width: 80, height: 80}}
                    resizeMode="center"
                    source={require('../assets/logo.png')}
                  />
                </View>
                <View style={{marginTop: 30}}>
                  <TextBox style={styles.lableText}>Welcome to</TextBox>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <TextBox style={styles.priceText}>Leads Key</TextBox>
                  </View>
                </View>
              </View>
              <View
                style={{
                  width: SCREEN_WIDTH - 60,
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  alignItems: 'flex-start',
                }}>
                <TextBox style={styles.lookingForLabel}>
                  What are you looking for?
                </TextBox>
              </View>
              <View
                style={{
                  margin: 10,
                  width: SCREEN_WIDTH - 60,
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 20,
                }}>
                {allLoginTab.map((item, index) => (
                  // <Shadow
                  //   distance={4}
                  //   startColor={'#fff7'}
                  //   // endColor={'#fff0'}
                  //   offset={[0, 0]}>
                  <View
                    style={{
                      borderRadius: 15,
                      backgroundColor: colors.background3,
                      elevation: 8,
                      width: SCREEN_WIDTH - 60,

                      padding: 5,
                      justifyContent: 'flex-start',
                      alignItems: 'center',
                      flexDirection: 'row',
                      marginVertical: 10,
                    }}>
                    <Image
                      style={{
                        width: spacing(45),
                        height: spacing(45),
                        // tintColor: colors.background,
                      }}
                      resizeMode="contain"
                      source={item?.path}
                    />
                    <TextBox style={styles.tochLabel}>{item?.name}</TextBox>
                  </View>
                  // </Shadow>
                ))}
              </View>
              <View
                style={{
                  width: '100%',
                  marginTop: 10,
                  // marginBottom: 20,
                  flexDirection: 'row',
                }}>
                <MyCarouselImage adsList={adsList} />
              </View>
            </View>
          </ScrollView>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: '100%',
              paddingLeft: 30,
              paddingRight: 40,
              paddingVertical: spacing(30),
              borderTopLeftRadius: 30,
              borderTopRightRadius: 30,
              backgroundColor: colors.background3,
            }}>
            <TouchableOpacity
              onPress={() => onPressNavigation('Register')}
              style={{
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <FontAwesomeIcon
                name="user-plus"
                size={30}
                color={colors.primary}
              />
              <TextBox style={{fontSize: 18}}>Register</TextBox>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onPressNavigation('Login')}
              style={{
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <MCIcon name="login" size={30} color={colors.primary} />
              <TextBox style={{fontSize: 18}}>Login</TextBox>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  lableText: {
    fontSize: 22,
    color: colors.primaryLight,
    textAlign: 'right',
    fontWeight: '400',
  },
  priceText: {
    fontSize: 26,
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
    fontSize: 16,
    paddingVertical: 5,
    textAlign: 'left',
    fontWeight: '300',
    marginLeft: 10,
  },
  registerText: {
    fontSize: 26,
    fontWeight: '400',
    color: colors.white,
  },
});
