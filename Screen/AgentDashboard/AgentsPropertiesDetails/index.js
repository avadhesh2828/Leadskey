import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Linking,
  Text,
  Image,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from '../../../Components/textBox';
import {colors, SCREEN_WIDTH, spacing} from '../../../constants/appStyles';
import {useUserInfo} from '../../../contexts/userInfo';

import Button from '../../../Components/button';
import {
  realEstateDetails,
  getAmenitiesOfProject,
  getPublisherDetailsOfProject,
  sendRequestToPublisherForAgent,
  alreadySendRequestToPublisherForAgent,
} from '../../../api/auth';
import Loader from '../../../Components/loader';

import getAppConfig from '../../../config/appconfig';
import MyCarouselImage from '../../../Components/ParallaxImageSlider/imageSlider';
import ConfirmationDialog from '../../../Components/confirmationDialog';
import WhatsAppButton from '../../../Components/button/whatsAppButton';
import moment from 'moment';
import FeatherIcon from 'react-native-vector-icons/Feather';
import PopupView from '../../../Components/popup';
import PhoneCallButton from '../../../Components/button/phoneCallButton';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
const images = ['image1', 'image2', 'image3', 'image4', 'image5', 'image6'];
const imageDefault = [
  {path: require('../../../assets/icon_images/property1.png')},
  {path: require('../../../assets/icon_images/property2.png')},
  {path: require('../../../assets/icon_images/property3.png')},
];

export default function AgentsPropertiesDetails(props) {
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
  const [publisherDetails, setPublisherDetails] = useState([]);
  const [alreadySentRequest, setAlreadySentRequest] = useState('');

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
  const imagesList = [];
  if (data.project) {
    images.map(image => {
      if (data?.project[image]) {
        imagesList.push({
          path: {
            uri: `${siteBaseUrl}/public/${image}/${data?.project[image]}`,
          },
        });
      }
    });
  }
  const [message, setMessage] = useState('Please call me back');

  console.log('imagesList is', imagesList);

  useEffect(() => {
    getData();
    getAmmenities();
    getPublisherDetails();
    getAddToSaleInfo();
  }, []);

  const getData = () => {
    setLoading(true);
    realEstateDetails(project_id)
      .then(data => {
        if (data.status) {
          setData(data.responseData);
          console.log('R  ', data.responseData);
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

  const getPublisherDetails = () => {
    setLoading(true);
    getPublisherDetailsOfProject(phone, mpin, project_id)
      .then(data => {
        console.log(' getPublisherDetailsOfProject  ', data?.responseData[0]);
        if (data.status) {
          setPublisherDetails(data?.responseData[0]);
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

  const getAddToSaleInfo = () => {
    setLoading(true);
    alreadySendRequestToPublisherForAgent(phone, mpin, project_id)
      .then(data => {
        if (data.status) {
          setAlreadySentRequest(data.responseData);
          console.log('Already', data.responseData);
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

  const addPropertyToSell = () => {
    if (alreadySentRequest !== 'Yes') {
      setLoading(true);
      sendRequestToPublisherForAgent(phone, mpin, project_id)
        .then(data => {
          if (data.status) {
            props.navigation.navigate('AgentLandingScreen');
          }

          Toast.show({
            type: 'success',
            text1: 'Request to Publisher successfully ',
          });
        })
        .catch(er => {
          Toast.show({
            type: 'error',
            text1: 'Request Failed to Publisher ',
          });
          console.log(er);
        })
        .finally(() => {
          console.log('Projects finally bllock');
          setLoading(false);
        });
    } else {
      props.navigation.navigate('AgentLandingScreen');
    }
  };

  console.log('data', data);
  return (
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
              flexDirection: 'row',
              justifyContent: 'flex-start',
              padding: 20,
              backgroundColor: colors.background,
            }}>
            <TouchableOpacity
              onPress={() => {
                props.navigation.goBack();
              }}>
              <Ionicons
                name="chevron-back-outline"
                size={30}
                color={colors.white}
              />
            </TouchableOpacity>
            <Text
              style={{
                fontSize: 18,
                color: colors.white,

                fontWeight: '600',
                textAlign: 'center',
                marginLeft: spacing(10),
                marginTop: spacing(5),
              }}>
              Property Details
            </Text>

            {/* <TouchableOpacity
              style={{
                borderRadius: 30,
                borderColor: colors.background3,
                borderWidth: 2,
                paddingVertical: 5,
                paddingHorizontal: spacing(15),
              }}
              onPress={() => onPressNavigation('AddProperty')}>
              <Text style={styles.realstateText}>+</Text>
            </TouchableOpacity> */}
          </View>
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
              <MyCarouselImage
                images={imagesList.length > 0 ? imagesList : imageDefault}
              />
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
            <TextBox bold color={colors.background3} type="h5">
              {item.project_name}
            </TextBox>
            <TextBox style={{marginTop: 8, color: colors.darkGray}}>
              {item.company_name} (Estd. {item.estd_year})
            </TextBox>
          </View>

          <OwnerDetails publisherDetails={publisherDetails} project={item} />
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
          <View
            style={{paddingHorizontal: 20, marginTop: 30, paddingBottom: 80}}>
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
        </ScrollView>
      </View>
      <View
        style={{
          flex: 1,
          width: '100%',
          justifyContent: item?.broker_comm ? 'center' : 'space-around',
          alignItems: 'center',
          position: 'absolute',
          bottom: 0,

          paddingVertical: spacing(10),
          backgroundColor: colors.white,
          flexDirection: 'row',
          elevation: 10,
          shadowColor: colors.transparentBlack,
          borderTopWidth: 1,
          borderTopColor: colors.transparentBlack,
        }}>
        {/* <TextBox color="white">200 Request</TextBox> */}
        {/* <TextBox
              // fontSize={24}

              style={{
                textAlign: 'center',
                fontSize: 16,
                color: colors.background,
                fontWeight: 'bold',
              }}>
              {`${'3'}%`}
            </TextBox> */}
        {item?.broker_comm ? (
          <View
            style={{
              flexDirection: 'row',

              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Image
              style={{
                width: spacing(24),
                height: spacing(24),
                tintColor: colors.background,
              }}
              resizeMode="contain"
              source={require('../../../assets/icon_images/commission.png')}
            />
            <TextBox
              // fontSize={24}

              style={{
                textAlign: 'center',
                fontSize: 16,
                color: colors.background,
                fontWeight: 'bold',
                marginLeft: spacing(10),
              }}>
              {`${data?.project?.broker_comm}%`}
            </TextBox>
          </View>
        ) : (
          <View
            style={{
              flexDirection: 'row',

              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {/* <Image
                  style={{
                    width: spacing(30),
                    height: spacing(30),
                    tintColor: colors.background,
                  }}
                  resizeMode="contain"
                  source={require('../../../assets/icon_images/commission.png')}
                /> */}

            <TextBox
              // fontSize={24}

              style={{
                textAlign: 'center',
                fontSize: 16,
                color: colors.background,
                fontWeight: 'bold',
                marginHorizontal: spacing(10),
              }}>
              {`Commission:- ${data?.project?.broker_comm || '0'}%`}
            </TextBox>
            <PhoneCallButton
              mobile={publisherDetails?.mobile}></PhoneCallButton>
          </View>
        )}
        <TouchableOpacity
          disabled={alreadySentRequest === 'Yes' ? true : false}
          onPress={() => addPropertyToSell()}
          style={{
            padding: spacing(16),
            width: '40%',
            backgroundColor: colors.background3,
            borderRadius: spacing(20),
            marginHorizontal: spacing(10),
            opacity: alreadySentRequest === 'Yes' ? 0.7 : 1,
          }}>
          <TextBox
            // fontSize={24}

            style={{
              textAlign: 'center',
              fontSize: 16,
              color: 'white',
              fontWeight: 'bold',
            }}>
            Add to Sale
          </TextBox>
        </TouchableOpacity>
        {/* </View> */}
      </View>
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
  lableCaller: {
    color: colors.background,
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'left',
  },
});

const OwnerDetails = ({publisherDetails, item}) => {
  const [isLoading, setLoading] = useState(true);
  {
    console.log('OwnerDetails', publisherDetails);
  }
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        // justifyContent: 'space-between',
        // alignItems: 'center',
        backgroundColor: colors.lavender,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginTop: spacing(15),
        marginHorizontal: spacing(30),
        borderRadius: 25,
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
          source={require('../../../assets/icon_images/userProfile.png')}
        />

        <View
          style={{
            flex: 1,
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            marginLeft: 20,
          }}>
          <TextBox style={styles.lableCaller}>
            {publisherDetails?.inv_name}
          </TextBox>
          {/* <TextBox style={[styles.lableCaller]}>{'Project'}</TextBox> */}
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 5,
            // marginTop: spacing(15),
          }}>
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
                `whatsapp://send?phone=${publisherDetails?.mobile}&text=${publisherDetails?.mobile}`,
              ).then(supported => {
                if (supported) {
                  Linking.openURL(
                    publisherDetails?.mobile
                      ? `whatsapp://send?phone=${publisherDetails?.mobile}&text=${publisherDetails?.mobile}`
                      : 'whatsapp://send?phone=+91000&text=${props?.WhatsAppMessage}',
                  );
                } else {
                  Toast.show({
                    type: 'error',
                    text1: 'Please Install Whatsapp',
                    text2: `Don't know how to open WhatsApp `,
                  });
                  console.log('');
                }
              });
            }}>
            <Ionicons color={colors.whatsApp} name="logo-whatsapp" size={25} />
          </TouchableOpacity>
          <PhoneCallButton mobile={publisherDetails?.mobile}></PhoneCallButton>
        </View>
      </View>
      {/* <TextBox style={styles.lableCaller}>{''}</TextBox> */}
    </View>
  );
};
