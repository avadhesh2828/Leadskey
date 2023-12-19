import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import {
  colors,
  fontSize,
  fontSizes,
  SCREEN_WIDTH,
  spacing,
} from '../../../constants/appStyles';
import ConfirmationDialog from '../../../Components/confirmationDialog';
import TextBox from '../../../Components/textBox';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Shadow} from 'react-native-shadow-2';
import GradientButton from '../../../Components/button/gradientButton';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {useUserInfo} from '../../../contexts/userInfo';
import {acceptRequestApi, declineRequestApi} from '../../../api/auth';
import Loader from '../../../Components/loader';
import ProjectDetailsDialog from '../../../Components/projectDetailsDialog';
import WhatsAppButton from '../../../Components/button/whatsAppButton';
import PhoneCallButton from '../../../Components/button/phoneCallButton';
import GlobleStyles from '../../../Styles/GlobleStyles';

export default function TelecallerRequestItem(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const item = props?.item;
  const reRender = props?.reRender;
  const [isLoading, setLoading] = useState(false);
  const [showDialog, setShowDialog] = React.useState(false);
  const [message, setMessage] = useState('');
  console.log('RequestFromPublisherItem ', props);
  const request_id = item?.req_id;
  const [accepting, setAccepting] = useState(false);
  const [rejecting, setRejecting] = useState(false);

  const [showDetails, setShowDetails] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);

  function acceptRequest() {
    setAccepting(true);

    acceptRequestApi(phone, mpin, request_id)
      .then(data => {
        console.log('acceptPublisherRequest', data);
        if (data.status) {
          setMessage(data?.message);
          setShowDialog(true);
        } else {
          setMessage(data?.message);
          setShowDialog(true);
        }
      })
      .catch(error => {
        setMessage('API error !');
        setShowDialog(true);
        console.log('Error in acceptPublisherRequest', error);
      })
      .finally(() => setAccepting(false));
  }

  function rejectRequest() {
    setRejecting(true);

    declineRequestApi(phone, mpin, request_id)
      .then(data => {
        console.log('declinePublisherRequest', data);
        if (data.status) {
          setMessage(data?.message);
          setShowDialog(true);
        } else {
          setMessage(data?.message);
          setShowDialog(true);
        }
      })
      .catch(error => {
        setMessage('API error !');
        setShowDialog(true);
        console.log('Error in declinePublisherRequest', error);
      })
      .finally(() => setRejecting(false));
  }

  return (
    <View style={GlobleStyles.scrollItem}>
      <View style={{flexDirection: 'row'}}>
        <View
          style={{
            flexDirection: 'row',
            flex: 1,
          }}>
          <View
            style={{
              flexDirection: 'column',
              // backgroundColor: 'yellow',
              justifyContent: 'flex-start',
              flex: 3,
            }}>
            <View style={{flexDirection: 'row'}}>
              <View style={{justifyContent: 'center', marginLeft: spacing(10)}}>
                <Text style={styles.nameTextStyle}>{item?.project_name}</Text>
                <TextBox style={styles.subtitleTextStyle}>
                  {item?.project_type == 're' ? 'Real Estate' : 'Projects'}{' '}
                  (Flats)
                </TextBox>
              </View>
            </View>
            <View>
              {item?.city_name ? (
                <TextBox style={styles.subtitleTextStyle}>
                  Location : {item?.city_name}{' '}
                </TextBox>
              ) : null}
              <TextBox style={styles.subtitleTextStyle}>
                Company Name : {item?.company_name}
              </TextBox>
            </View>
            {item?.isSent === true && item?.req_status === 0 ? (
              <TextBox style={styles.subtitleTextStyle}>
                Status : Request Sent{' '}
              </TextBox>
            ) : null}
          </View>
          <View
            style={{
              flexDirection: 'column',
              justifyContent: 'flex-start',
              alignItems: 'center',
              flex: 2,
            }}>
            <View
              style={{
                justifyContent: 'center',
                alignContent: 'center',
                width: 60,
                height: 60,
                overflow: 'hidden',
                // borderRadius: 50,
                marginTop: 15,
              }}>
              <Image
                style={{
                  width: 60,
                  height: 60,
                  resizeMode: 'contain',
                  alignSelf: 'center',
                }}
                source={
                  item?.isSent
                    ? require('../../../assets/icon_images/user-with-message/user-with-message-sent.png')
                    : require('../../../assets/icon_images/user-with-message/user-with-message-Received.png')
                }
              />
              {/* <FeatherIcon
                color={
                  item?.req_status === 0
                    ? colors.MediumSlateBlue
                    : item?.req_status === 1
                    ? colors.green
                    : item?.req_status === 2
                    ? colors.red
                    : colors.white
                }
                name="message-square"
                size={55}
              /> */}
            </View>
            <Text
              style={{
                marginTop: 10,
                color: colors.white,
                fontSize: fontSizes.small,
                marginBottom: 10,
              }}>
              {item?.req_date}{' '}
            </Text>
            <TouchableOpacity onPress={() => setShowDetails(true)}>
              <TextBox style={styles.subtitleTextStyle}>View Details </TextBox>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {item?.isSent !== true && item?.req_status === 0 ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            marginVertical: spacing(15),
          }}>
          <WhatsAppButton WhatsAppNumber={item?.publisher_mobile} />
          <PhoneCallButton mobile={item?.publisher_mobile} />
        </View>
      ) : null}
      {item?.isSent !== true && item?.req_status === 0 ? (
        <View
          style={{
            marginHorizontal: '20%',
            marginVertical: 10,
            justifyContent: 'space-around',
            flexDirection: 'row',
          }}>
          <GradientButton
            disabled={accepting}
            style={{alignItems: 'center', justifyContent: 'center'}}
            onPress={() => rejectRequest()}>
            {rejecting ? (
              <Loader />
            ) : (
              <Text
                style={{
                  color: 'white',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                {'   '}Reject{'   '}
              </Text>
            )}
          </GradientButton>
          <GradientButton
            disabled={rejecting}
            style={{alignItems: 'center', justifyContent: 'center'}}
            onPress={() => acceptRequest()}>
            {accepting ? (
              <Loader />
            ) : (
              <Text
                style={{
                  color: 'white',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                {'   '}Accept{'   '}
              </Text>
            )}
          </GradientButton>
        </View>
      ) : item?.req_status === 1 ? (
        <View
          style={{
            marginHorizontal: '10%',
            marginVertical: 5,
            paddingVertical: 5,
            borderRadius: 5,
            // backgroundColor: colors.gray2,
          }}>
          <Text
            style={{
              color: colors.green,
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
            {'   '}Accepted{'   '}
          </Text>
        </View>
      ) : item?.req_status === 2 ? (
        <View
          style={{
            marginHorizontal: '10%',
            marginVertical: 5,
            paddingVertical: 5,
            borderRadius: 5,
            // backgroundColor: colors.gray2,
          }}>
          <Text
            style={{
              color: colors.red,
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
            {'   '}Rejected{'   '}
          </Text>
        </View>
      ) : null}
      <ConfirmationDialog
        visible={showDialog}
        confirmText="OK"
        hideCancel={true}
        // onRequestClose={() => setShowDialog(false)}
        title={message}
        // "Are you sure to reject this telecaller "
        onConfirm={() => {
          setShowDialog(false);
          reRender();
        }}
      />
      <ProjectDetailsDialog
        visible={showDetails}
        confirmText="Close"
        item={item}
        onConfirm={() => {
          setShowDetails(false);
        }}
      />
      <ConfirmationDialog
        visible={showUpdateDialog}
        confirmText="OK"
        hideCancel={true}
        onRequestClose={() => setShowUpdateDialog(false)}
        title={message}
        onConfirm={() => {
          setMessage('');
          setShowUpdateDialog(false);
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
    fontSize: spacing(20),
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
  nameTextStyle: {
    color: colors.white,
    fontSize: fontSizes.body1,
  },
  subtitleTextStyle: {
    color: colors.white,
    fontSize: fontSizes.subtitle2,
  },
});
