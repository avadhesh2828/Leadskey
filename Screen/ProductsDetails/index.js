import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Linking,
  Text,
  Image,
  Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from '../../Components/textBox';
import {colors, SCREEN_WIDTH, spacing} from '../../constants/appStyles';
import {useUserInfo} from '../../contexts/userInfo';
import RequestNow from './RequestNow';
import Loader from '../../Components/loader';
import Toast from 'react-native-toast-message';
import getAppConfig from '../../config/appconfig';
import ConfirmationDialog from '../../Components/confirmationDialog';
import RNFetchBlob from 'rn-fetch-blob';
import CarouselImage from '../../Components/ParallaxImageSlider/CarouselImage';
import {REQUEST_OPTIONS} from '../../constants/variables';
import LinearGradient from 'react-native-linear-gradient';
import {getProductsDetailsById} from '../../api/products';
import {ActivityIndicator} from 'react-native-paper';

const images = ['image1', 'image2', 'image3', 'image4', 'image5', 'image6'];

const {OS, select} = Platform;
const permissions = [];

const dirs = RNFetchBlob.fs.dirs;

export default function ProductsDetails(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const [showCallback, setShowCallback] = useState(false);
  const [showSiteVisit, setShowSiteVisit] = useState(false);

  const item = props.navigation.getParam('item');
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  console.log('user data', user);

  const inv_id = user?.inv_id;

  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState({});
  const [dataAmenities, setDataAmenities] = useState([]);

  const [showDialog2, setShowDialog2] = useState(false);
  const [confirmText, setConfirmText] = useState('OK');
  const [cancelText, setCancelText] = useState('Cancel');
  const [pay_type, setPay_type] = useState(1);

  const project_id = item.id;
  const publisher_id = item.posted_by;
  const requested_cust_id = user?.inv_id;
  // const callback_msg = 'call me';

  const imagesList = [];
  if (data?.product) {
    images.map(image => {
      if (data?.product?.[image]) {
        imagesList.push({
          path: {
            uri: `${siteBaseUrl}/public/products/${image}/${data?.product?.[image]}`,
          },
        });
      }
    });
  }
  const [message, setMessage] = useState('Please call me back');

  console.log('imagesList is', imagesList, data?.product);

  useEffect(() => {
    getData();
    // getAmmenities();
  }, []);

  const getData = () => {
    // setLoading(true);
    getProductsDetailsById({
      mobile: phone,
      mpin: mpin,
      product_id: project_id,
    })
      .then(data => {
        if (data?.data?.status) {
          setData(data?.data?.responseData);
          console.log('R  ', data?.data?.responseData);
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

  // const getAmmenities = () => {
  //   setLoading(true);
  //   getAmenitiesOfProject(phone, mpin, project_id)
  //     .then(data => {
  //       console.log(' getAmmenities  ', data);
  //       if (data.status) {
  //         setDataAmenities(data?.responseData?.amenities);
  //         console.log(
  //           'Real Estate Projects Details in getAmmenities  ',
  //           data.responseData,
  //         );
  //       }
  //     })
  //     .catch(er => {
  //       console.log(er);
  //     })
  //     .finally(() => {
  //       console.log('Projects finally bllock');
  //       setLoading(false);
  //     });
  // };

  const downloadPDF = async (url, fileName) => {
    setLoading(true);
    console.log('downloadPDF', url, fileName);
    const targetDir = select({
      ios: dirs.DocumentDir,
      android: dirs.DownloadDir,
    });
    const filePath = `${targetDir}/${fileName}`;

    let blobConfig;
    if (OS === 'android') {
      blobConfig = {
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          path: filePath,
        },
      };
    } else {
      blobConfig = {path: filePath};
    }

    try {
      const resp = await RNFetchBlob.config({
        fileCache: true,
        ...blobConfig,
      }).fetch('GET', url);

      // const shareOptions = {
      //   type: 'application/pdf',
      //   title: 'Share statement',
      //   url: `file://${resp.path()}`,
      //   // saveToFiles: true,
      // };
      // await Share.open(shareOptions);

      // if (OS === 'ios') {
      //   const shareOptions = {
      //     title: 'Save statement',
      //     url: resp.path(),
      //     saveToFiles: true,
      //   };
      //   await Share.open(shareOptions);
      // }

      Toast.show({
        type: 'success',
        position: 'bottom',
        text1: 'Success',
        text2: 'File downloaded successfully.',
        visibilityTime: 3000,
        autoHide: true,
        bottomOffset: 10,
      });
    } catch (error) {
      console.log('error', error);
    } finally {
      setLoading(false);
    }
  };

  const onClickRequest = id => {
    setShowSiteVisit(true);
  };

  const renderRow = (name, value) => (
    <View style={styles.row}>
      <View style={styles.leftCol}>
        <TextBox color={colors.background3}>{name}:</TextBox>
      </View>
      <View style={{}}>
        <TextBox color={colors.background3} bold textAlign="center">
          {value}
        </TextBox>
      </View>
    </View>
  );

  return isLoading ? (
    <View style={{flex: 1, justifyContent: 'center'}}>
      <Loader large />
    </View>
  ) : (
    <>
      <View
        style={{
          // marginTop: 10,
          flexDirection: 'row',
          marginHorizontal: 50,
          // padding: 5,
          position: 'absolute',
          top: -40,
          zIndex: 99999999,
          justifyContent: 'center',
          alignItems: 'center',
          // backgroundColor:colors.background,
          // width:'100%'
        }}>
        <Text
          style={{
            flex: 1,
            fontSize: 20,
            fontWeight: 'bold',
            color: colors.white,
          }}
          numberOfLines={1}>
          {data?.product.service_name}
        </Text>
      </View>
      <View
        style={{
          flex: 1,
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.white,
        }}>
        <ScrollView>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 20,
              // paddingTop: 10,
              paddingBottom: 20,
            }}>
            <View style={{width: '100%'}}>
              {imagesList.length > 0 ? (
                <CarouselImage images={imagesList} />
              ) : (
                <View
                  style={{
                    height: SCREEN_WIDTH / 2 - 50,
                    justifyContent: 'center',
                    alignItems: 'center',
                    // backgroundColor: 'red',
                    width: '100%',
                  }}>
                  <ActivityIndicator
                    size={'large'}
                    color={colors.primary}></ActivityIndicator>
                </View>
              )}
            </View>
          </View>
          <View
            style={{
              paddingVertical: 5,
              flexDirection: 'row',
              borderTopWidth: 0.5,
              borderTopColor: colors.darkSlateBlue,
              borderBottomWidth:
                data?.product.facebook_link ||
                data?.product.twitter_link ||
                data?.product.instagram_link ||
                data?.product.youtube_link
                  ? 0.5
                  : 0,
              borderBottomColor: colors.darkSlateBlue,
            }}>
            {data?.product.facebook_link ? (
              <TouchableOpacity
                onPress={() => Linking.openURL(data?.product.facebook_link)}
                style={{padding: 10, paddingLeft: 20}}>
                <Ionicons name="logo-facebook" color="#1b74e4" size={25} />
              </TouchableOpacity>
            ) : null}
            {data?.product.twitter_link ? (
              <TouchableOpacity
                onPress={() => Linking.openURL(data?.product.twitter_link)}
                style={{padding: 10}}>
                <Ionicons
                  name="logo-twitter"
                  // style={{backgroundColor: 'white', padding: -10}}
                  color="#188CD8"
                  size={25}
                />
              </TouchableOpacity>
            ) : null}
            {data?.product.instagram_link ? (
              <TouchableOpacity
                onPress={() => Linking.openURL(data?.product.instagram_link)}
                style={{padding: 10}}>
                <Ionicons
                  name="logo-instagram"
                  // style={{backgroundColor: 'white', padding: -10}}
                  color="#bc2a8d"
                  size={25}
                />
              </TouchableOpacity>
            ) : null}
            {data?.product.youtube_link ? (
              <TouchableOpacity
                onPress={() => Linking.openURL(data?.product.youtube_link)}
                style={{padding: 10}}>
                <Ionicons
                  name="logo-youtube"
                  // style={{backgroundColor: 'white', padding: -10}}
                  color="#FF0000"
                  size={25}
                />
              </TouchableOpacity>
            ) : null}
            {/* {data?.product.instagram_link ? (
              <TouchableOpacity onPress={() => Linking.openURL(data?.product.instagram_link)} style={{padding: 10}}>
                <Ionicons
                  name="logo-linkedin"
                  // style={{backgroundColor: 'white', padding: -10}}
                  color="#0173B1"
                  size={25}
                />
              </TouchableOpacity>
            ) : null} */}
          </View>
          <View style={{paddingHorizontal: 20, paddingTop: 20}}>
            <TextBox bold color={colors.background3} type="h5">
              {data?.product?.product_name}
            </TextBox>
            <TextBox style={{marginTop: 8, color: colors.darkGray}}>
              {data?.product?.sale_type}
            </TextBox>
            <TextBox style={{marginTop: 8, color: colors.darkGray}}>
              {data?.product?.category_name}
            </TextBox>
            <View
              style={{
                marginTop: 8,
                flexDirection: 'row',
                paddingRight: 50,
                marginTop: 10,
              }}>
              {/* <TextBox type="body2" style={{color: colors.darkGray}}>
                <Ionicons
                  name="navigate"
                  color={colors.darkGray}
                  size={15}
                  style={{marginTop: 2}}
                />{' '}
                {data?.product?.address},{data?.product?.city_name},{' '}
                {data?.product?.state_name} - {data?.product?.pincode}.
              </TextBox> */}
            </View>
          </View>

          {data?.details_info && data?.details_info.length > 0 ? (
            <View style={{paddingHorizontal: 20, marginTop: 30}}>
              <TextBox style={{}} color={colors.background3} bold type="body1">
                Hightlights
              </TextBox>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'column',
                  backgroundColor: 'red',
                }}></View>
              {data?.details_info.map((item, index) => (
                <TextBox color="darkGray" type="caption" style={{marginTop: 5}}>
                  <Ionicons name="ellipse" size={12} color={colors.darkGray} />
                  <TextBox
                    color="darkGray"
                    type="caption"
                    style={{marginLeft: 10}}>
                    {'  '}
                    {item?.product_details}
                  </TextBox>{' '}
                </TextBox>
              ))}
            </View>
          ) : null}
          {/* 
          {data?.faqs ? (
            <View style={{paddingHorizontal: 20, marginTop: 30}}>
              <TextBox style={{}} color={colors.background3} bold type="body1">
                Offered Services
              </TextBox>
              {data?.faqs?.map(item => (
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <TextBox
                    color="darkGray"
                    type="caption"
                    style={{marginTop: 5}}>
                    <Ionicons name="star" size={12} color={colors.darkGray} />
                    <TextBox
                      color="darkGray"
                      type="caption"
                      style={{marginLeft: 10}}>
                      {'  '}
                      {item?.faq}{' '}
                    </TextBox>{' '}
                  </TextBox>
                </View>
              ))}
            </View>
          ) : null} */}

          <View style={{paddingHorizontal: 20, marginTop: 30}}>
            <TextBox style={{}} color={colors.background3} bold type="body1">
              About Products
            </TextBox>
            <TextBox
              style={{
                marginTop: spacing(10),
                textAlign: 'justify',
                marginBottom: spacing(15),
              }}
              color="darkGray"
              type="caption">
              {data?.product?.product_description}
            </TextBox>
          </View>

          <View style={{height: 50}}></View>
        </ScrollView>

        <View
          style={{
            flex: 1,
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'absolute',
            bottom: 0,
            height: 60,
            // paddingLeft: spacing(35),
            paddingVertical: 10,
            backgroundColor: colors.background,
            flexDirection: 'row',
          }}>
          {/* <TextBox color="white">200 Request</TextBox> */}
          {/* <View
            style={{
              flexDirection: 'row',
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              paddingHorizontal:spacing(20)
            }}> */}
          {/* <TouchableOpacity
            onPress={() => {
              Linking.openURL(
                data?.product?.contact_no
                  ? `tel:+91${data?.product?.contact_no}`
                  : 'tel:+91000',
              );
            }}
            style={{
              width: '20%',
              alignContent: 'center',
              justifyContent: 'center',
              paddingVertical: 10,
            }}>
            <Image
              style={{width: 22, height: 22}}
              resizeMode="contain"
              source={require('../../assets/icon_images/call.png')}
            />
          </TouchableOpacity> */}
          <TouchableOpacity onPress={() => onClickRequest(data?.product)}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{
                // backgroundColor: colors.primaryLight,
                borderRadius: 8,
                padding: 8,
                paddingHorizontal: 30,
                flexDirection: 'row',
              }}>
              <Text style={{color: colors.primary}}>{'Request'}</Text>
            </LinearGradient>
          </TouchableOpacity>
          {/* <TouchableOpacity
            style={{
              width: '20%',
              alignContent: 'center',
              justifyContent: 'center',
            }}
            onPress={() => {
              Linking.canOpenURL(
                `whatsapp://send?phone=${data?.product?.contact_no}&text=${data?.product?.contact_no}`,
              ).then(supported => {
                if (supported) {
                  Linking.openURL(
                    data?.product?.contact_no
                      ? `whatsapp://send?phone=${data?.product?.contact_no}&text=${data?.product?.contact_no}`
                      : 'whatsapp://send?phone=+91000&text=${props?.WhatsAppMessage}',
                  );
                } else {
                  console.log("Don't know how to open WhatsApp ");
                }
              });
            }}>
            <Ionicons color={colors.whatsApp} name="logo-whatsapp" size={25} />
          </TouchableOpacity> */}
          {/* </View> */}
        </View>
      </View>
      <RequestNow
        visible={showSiteVisit}
        onRequestClose={() => setShowSiteVisit(false)}
        product_id={data?.product?.id}
        user_id={data?.product?.user_id}
        type={data?.product?.sale_type}
        setShowSiteVisit={setShowSiteVisit}
        confirmText="Send"
        title={`${data?.product?.sale_type}`}
        // onConfirm={() => {
        //   setShowSiteVisit(false);
        // }}
      />
      {/*
      <ConfirmationDialog
        visible={showDialog2}
        confirmText={confirmText}
        cancelText={cancelText}
        // hideCancel={true}
        onRequestClose={() => setShowDialog2(false)}
        title={message}
        // "Are you sure to reject this telecaller "
        onConfirm={() => {
          setShowDialog2(false);
          if (
            item?.status === 1 &&
            item?.paid_amount > 0 &&
            item?.tele_budget === 0
          ) {
            props.navigation.navigate('TelemarketingBudget', {
              item,
              // refetchData,
            });
          } else {
            setShowDialog2(true);
          }
        }}
      /> */}
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: spacing(10),
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginRight: spacing(20),
  },
  leftCol: {},
});
