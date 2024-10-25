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
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from '../../Components/textBox';
import {colors, SCREEN_WIDTH, spacing} from '../../constants/appStyles';
import {useUserInfo} from '../../contexts/userInfo';
import MyCarousel from '../../Components/ParallaxImageSlider';
import GradientButton from '../../Components/button/gradientButton';
import CallBackDialog from './callbackDialog';
import SiteVisitDialog from './visitDialog';
import Button from '../../Components/button';
import {
  realEstateDetails,
  callBackRequests,
  siteVisitRequest,
  getAmenitiesOfProject,
} from '../../api/auth';
import Loader from '../../Components/loader';
import Toast from 'react-native-toast-message';
import getAppConfig from '../../config/appconfig';
import MyCarouselImage from '../../Components/ParallaxImageSlider/imageSlider';
import ConfirmationDialog from '../../Components/confirmationDialog';
import WhatsAppButton from '../../Components/button/whatsAppButton';
import Share from 'react-native-share';
import RNFetchBlob from 'rn-fetch-blob';
import CarouselImage from '../../Components/ParallaxImageSlider/CarouselImage';
import FastImage from 'react-native-fast-image';

const images = ['image1', 'image2', 'image3', 'image4', 'image5', 'image6'];

const {OS, select} = Platform;
const permissions = [];

const dirs = RNFetchBlob.fs.dirs;
const {width: screenWidth} = Dimensions.get('window');

export default function RealEstateDetail(props) {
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
  const highlight = data.highlights ? data.highlights : undefined;
  const propdetails = data.propdetails ? data?.propdetails : undefined;
  const contactNumber = data.project ? data?.project.mobile : undefined;

  const [message, setMessage] = useState('Please call me back');
  const [imagesList, setImagesList] = useState([]);

  useEffect(() => {
    getData();
    getAmmenities();
  }, []);

  const getData = () => {
    setLoading(true);
    realEstateDetails(project_id)
      .then(data => {
        console.log('Realestate<<<', data.responseData);
        if (data.status) {
          setData(data.responseData);
          fetchImages(data?.responseData?.project);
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

  const fetchImages = data => {
    const imagesList = [];
    if (data) {
      images.map(image => {
        if (data[image]) {
          imagesList.push({
            path: {
              uri: `${siteBaseUrl}/public/${image}/${data[image]}`,
            },
          });
        }
      });
    }
    console.log('imagesList', imagesList);
    setImagesList(imagesList);
  };

  const getAmmenities = () => {
    setLoading(true);
    getAmenitiesOfProject(phone, mpin, project_id)
      .then(data => {
        console.log(' getAmmenities  ', data);
        if (data.status) {
          setDataAmenities(data?.responseData?.amenities);
          console.log(
            'Real Estate Projects Details in getAmmenities  ',
            data.responseData,
          );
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
          {item.project_name}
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
              {/* {imagesList.length ? ( */}
              {/* // <CarouselImage images={imagesList} />
              // ) : ( */}
              <View
                style={{
                  width: screenWidth,
                  height: screenWidth / 2 - 50,
                  justifyContent: 'center',
                  alignItems: 'center',

                  borderRadius: 15,
                }}>
                <FastImage
                  style={{
                    height: '100%',
                    width: '85%',
                    resizeMode: 'stretch',
                    borderRadius: 15,
                    // backgroundColor: 'red',
                    // borderTopLeftRadius: 10,
                    // borderBottomLeftRadius: 10,
                  }}
                  source={require('../../assets/realestate/image-2.jpg')}
                />
              </View>
              {/* )} */}
            </View>
          </View>
          <View
            style={{
              paddingVertical: 5,
              flexDirection: 'row',
              borderTopWidth: 0.5,
              borderTopColor: colors.darkSlateBlue,
              borderBottomWidth:
                item.facebook_link ||
                item.twitter_link ||
                item.instagram_link ||
                item.youtube_link
                  ? 0.5
                  : 0,
              borderBottomColor: colors.darkSlateBlue,
            }}>
            {item.facebook_link ? (
              <TouchableOpacity
                onPress={() => Linking.openURL(item.facebook_link)}
                style={{padding: 10, paddingLeft: 20}}>
                <Ionicons name="logo-facebook" color="#1b74e4" size={25} />
              </TouchableOpacity>
            ) : null}
            {item.twitter_link ? (
              <TouchableOpacity
                onPress={() => Linking.openURL(item.twitter_link)}
                style={{padding: 10}}>
                <Ionicons
                  name="logo-twitter"
                  // style={{backgroundColor: 'white', padding: -10}}
                  color="#188CD8"
                  size={25}
                />
              </TouchableOpacity>
            ) : null}
            {item.instagram_link ? (
              <TouchableOpacity
                onPress={() => Linking.openURL(item.instagram_link)}
                style={{padding: 10}}>
                <Ionicons
                  name="logo-instagram"
                  // style={{backgroundColor: 'white', padding: -10}}
                  color="#bc2a8d"
                  size={25}
                />
              </TouchableOpacity>
            ) : null}
            {item.youtube_link ? (
              <TouchableOpacity
                onPress={() => Linking.openURL(item.youtube_link)}
                style={{padding: 10}}>
                <Ionicons
                  name="logo-youtube"
                  // style={{backgroundColor: 'white', padding: -10}}
                  color="#FF0000"
                  size={25}
                />
              </TouchableOpacity>
            ) : null}
            {/* {item.instagram_link ? (
              <TouchableOpacity onPress={() => Linking.openURL(item.instagram_link)} style={{padding: 10}}>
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
            {item.brochure || item.layout ? (
              <View style={{flexDirection: 'row', paddingBottom: spacing(20)}}>
                {item.layout ? (
                  <Button
                    onPress={() =>
                      downloadPDF(
                        'https://myleadskey.com/public/layouts/' + item.layout,
                        item.layout,
                      )
                    }>
                    Layout
                  </Button>
                ) : null}
                <View style={{flex: 1}} />
                {item.brochure ? (
                  <Button
                    onPress={() =>
                      downloadPDF(
                        'https://myleadskey.com/public/brochures/' +
                          item.brochure,
                        item.brochure,
                      )
                    }>
                    Brochure
                  </Button>
                ) : null}
              </View>
            ) : null}
            <TextBox bold color={colors.background3} type="h5">
              {item.project_name}
            </TextBox>
            <TextBox style={{marginTop: 8, color: colors.darkGray}}>
              {item.company_name} (Estd. {item.estd_year})
            </TextBox>
            <View
              style={{
                marginTop: 8,
                flexDirection: 'row',
                paddingRight: 50,
                marginTop: 10,
              }}>
              <TextBox type="body2" style={{color: colors.darkGray}}>
                <Ionicons
                  name="navigate"
                  color={colors.darkGray}
                  size={15}
                  style={{marginTop: 2}}
                />{' '}
                {item.address}, {item.town},{item.city_name}, {item.state_name}{' '}
                - {item.pincode}.
              </TextBox>
            </View>
          </View>
          <View style={{paddingHorizontal: 20, marginTop: 30}}>
            <TextBox style={{}} color={colors.background3} bold type="body1">
              Property Details
            </TextBox>
            {renderRow('Property Type', item.property_type)}
            {item.property_possession
              ? renderRow('Property Possession', item.property_possession)
              : null}
            {propdetails && propdetails.length > 0
              ? propdetails.map(propData => (
                  <View style={{flexDirection: 'row'}}>
                    {renderRow(
                      `Area(${
                        item.property_type == 'Plots' ? 'sqyrd' : 'sqfts'
                      })`,
                      propData?.area,
                    )}
                    {renderRow('Qty', propData?.qty)}
                    {renderRow(
                      `Price/${
                        item.property_type == 'Plots' ? 'sqyrd' : 'sqft'
                      }`,
                      propData?.price,
                    )}
                  </View>
                ))
              : null}
          </View>

          {dataAmenities && dataAmenities.length > 0 ? (
            <View style={{paddingHorizontal: 20, marginTop: 30}}>
              <TextBox style={{}} color={colors.background3} bold type="body1">
                Amenities
              </TextBox>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'column',
                  backgroundColor: 'red',
                }}></View>
              {dataAmenities.map((item, index) => (
                <TextBox color="darkGray" type="caption" style={{marginTop: 5}}>
                  <Ionicons name="ellipse" size={12} color={colors.darkGray} />
                  <TextBox
                    color="darkGray"
                    type="caption"
                    style={{marginLeft: 10}}>
                    {'  '}
                    {item}
                  </TextBox>{' '}
                </TextBox>
              ))}
            </View>
          ) : null}

          {highlight ? (
            <View style={{paddingHorizontal: 20, marginTop: 30}}>
              <TextBox style={{}} color={colors.background3} bold type="body1">
                Highlights
              </TextBox>
              {highlight?.map(item => (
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
                      {item?.highlight_description}
                    </TextBox>{' '}
                  </TextBox>
                </View>
              ))}
            </View>
          ) : null}

          <View style={{paddingHorizontal: 20, marginTop: 30}}>
            <TextBox style={{}} color={colors.background3} bold type="body1">
              About Project
            </TextBox>
            <TextBox
              style={{
                marginTop: spacing(10),
                textAlign: 'justify',
                marginBottom: spacing(15),
              }}
              color="darkGray"
              type="caption">
              {data.project?.project_description}
            </TextBox>
          </View>

          <View style={{height: 50}}></View>
        </ScrollView>
        {console.log('inv_id and item.posted_by ', inv_id, item?.posted_by)}
        <View
          style={{
            flex: 1,
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'absolute',
            bottom: 0,
            height: 60,
            paddingLeft: spacing(35),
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
          <TouchableOpacity
            onPress={() => {
              Linking.openURL(`tel:${contactNumber}`);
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
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowCallback(true)}
            style={{
              width: '20%',
              alignContent: 'center',
              justifyContent: 'center',
              paddingVertical: 10,
            }}>
            <Image
              style={{width: 22, height: 22}}
              resizeMode="contain"
              source={require('../../assets/icon_images/callBack.png')}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowSiteVisit(true)}
            style={{
              width: '20%',
              alignContent: 'center',
              justifyContent: 'center',
              paddingVertical: 10,
            }}>
            <Image
              style={{width: 22, height: 22}}
              resizeMode="contain"
              source={require('../../assets/icon_images/siteRequest.png')}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              width: '20%',
              alignContent: 'center',
              justifyContent: 'center',
            }}
            onPress={() => {
              Linking.canOpenURL(
                `whatsapp://send?phone=${data?.project?.mobile}&text=${data?.project?.mobile}`,
              ).then(supported => {
                if (supported) {
                  Linking.openURL(
                    data?.project?.mobile
                      ? `whatsapp://send?phone=${data?.project?.mobile}&text=${data?.project?.mobile}`
                      : 'whatsapp://send?phone=+91000&text=${props?.WhatsAppMessage}',
                  );
                } else {
                  console.log("Don't know how to open WhatsApp ");
                }
              });
            }}>
            <Ionicons color={colors.whatsApp} name="logo-whatsapp" size={25} />
          </TouchableOpacity>

          {/* </View> */}
        </View>
      </View>
      <SiteVisitDialog
        visible={showSiteVisit}
        onRequestClose={() => setShowSiteVisit(false)}
        project_id={project_id}
        publisher_id={publisher_id}
        requested_cust_id={requested_cust_id}
        setShowSiteVisit={setShowSiteVisit}
        confirmText="Send"
        title={`Site Visit Request For : ${item.project_name}`}
        // onConfirm={() => {
        //   setShowSiteVisit(false);
        // }}
      />
      <CallBackDialog
        visible={showCallback}
        onRequestClose={() => setShowCallback(false)}
        confirmText="Send"
        project_id={project_id}
        publisher_id={publisher_id}
        requested_cust_id={requested_cust_id}
        setShowCallback={setShowCallback}
        title={`Callback Request For : ${item.project_name}`}
        // onConfirm={() => {
        //   setcallBackRequests();

        //   setShowCallback(false);
        // }}
      />
      <SiteVisitDialog
        visible={showSiteVisit}
        onRequestClose={() => setShowSiteVisit(false)}
        project_id={project_id}
        publisher_id={publisher_id}
        requested_cust_id={requested_cust_id}
        setShowSiteVisit={setShowSiteVisit}
        confirmText="Send"
        title={`Site Visit Request For : ${item.project_name}`}
        // onConfirm={() => {
        //   setShowSiteVisit(false);
        // }}
      />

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
            setShowDialog(true);
          }
        }}
      />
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
