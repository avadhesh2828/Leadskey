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
import CallerDetailsDialog from '../../../Components/callerDetailsDialog';
import WhatsAppButton from '../../../Components/button/whatsAppButton';
import PhoneCallButton from '../../../Components/button/phoneCallButton';
import AudioPlayer from '../../../Components/audioPlayer';
import getAppConfig from '../../../config/appconfig';

export default function PublisherRequestItem(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const item = props?.item;
  const reRender = props?.reRender;
  const [isLoading, setLoading] = useState(false);
  const [showDialog, setShowDialog] = React.useState(false);
  const [message, setMessage] = useState('');
  // console.log('PublisherRequestItem ', props);

  const request_id = item?.req_id;
  const [accepting, setAccepting] = useState(false);
  const [rejecting, setRejecting] = useState(false);

  const [showDetails, setShowDetails] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);

  const [showAudioPlayer, setShowAudioPlayer] = useState(false);
  const [audioFile, setAudioFile] = useState('');

  function acceptRequest() {
    setAccepting(true);

    acceptRequestApi(phone, mpin, request_id)
      .then(data => {
        console.log('acceptTelecallerRequest', data);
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
        console.log('Error in acceptTelecallerRequest', error);
      })
      .finally(() => setAccepting(false));
  }

  function rejectRequest() {
    setRejecting(true);

    declineRequestApi(phone, mpin, request_id)
      .then(data => {
        console.log('declineTelecallerRequest', data);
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
        console.log('Error in declineTelecallerRequest', error);
      })
      .finally(() => setRejecting(false));
  }

  return (
    <View
      style={{
        borderRadius: 10,
        backgroundColor: colors.background2,
        marginVertical: 7,
        width: SCREEN_WIDTH - 20,
        paddingRight: 15,
        elevation: 5,
        marginHorizontal: 10,
        padding: 10,
      }}>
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
              <View
                style={{
                  justifyContent: 'center',
                  alignContent: 'center',
                  width: 60,
                  height: 60,
                  // borderRadius: 100,
                  overflow: 'hidden',
                  // elevation: 5,
                  //   borderWidth: 1,
                  borderRadius: 50,
                  margin: 5,
                }}>
                <Image
                  style={{
                    width: 60,
                    height: 60,
                    // resizeMode: 'center',
                    alignSelf: 'center',
                  }}
                  // source={require('../../../assets/abdu.jpg')}
                  source={{
                    uri: item?.photo
                      ? `${siteBaseUrl}/public/telecallerPhotos/${item.photo}`
                      : `${siteBaseUrl}/public/telecallerPhotos/telecaller.jpeg`,
                  }}
                />
              </View>
              <View style={{justifyContent: 'center', marginLeft: spacing(10)}}>
                <Text style={styles.nameTextStyle}>
                  {item?.telecaller_nick_name}
                </Text>
                <TextBox style={styles.subtitleTextStyle}>
                  ( {item?.dob} )
                </TextBox>
              </View>
            </View>
            <View>
              <TextBox style={styles.subtitleTextStyle}>
                {item?.qualification}
                {'\n'}
                {item?.languages}
              </TextBox>
              <TextBox style={styles.subtitleTextStyle}>
                Experience :- {item?.experience}
              </TextBox>
              <TextBox style={styles.subtitleTextStyle}>
                Project : {item?.project_name} ( Real Estate ){' '}
              </TextBox>
              {item?.isSent === true && item?.req_status === 0 ? (
                <TextBox style={styles.subtitleTextStyle}>
                  Status : Request Sent{' '}
                </TextBox>
              ) : null}
            </View>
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
        <>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-around',
              marginVertical: spacing(15),
            }}>
            <GradientButton
              style={{alignItems: 'center'}}
              disabled={!item?.sample_voice1}
              onPress={() => {
                setAudioFile(
                  `${siteBaseUrl}/public/voice_1/${item?.sample_voice1}`,
                );
                setShowAudioPlayer(true);
              }}>
              <FeatherIcon color={colors.white} name="volume-2" size={25} />
            </GradientButton>
            <GradientButton
              style={{alignItems: 'center'}}
              disabled={!item?.sample_voice2}
              onPress={() => {
                setAudioFile(
                  `${siteBaseUrl}/public/voice_2/${item?.sample_voice2}`,
                );
                setShowAudioPlayer(true);
              }}>
              <FeatherIcon color={colors.white} name="volume-2" size={25} />
            </GradientButton>
            <GradientButton
              style={{alignItems: 'center'}}
              disabled={!item?.sample_voice3}
              onPress={() => {
                setAudioFile(
                  `${siteBaseUrl}/public/voice_3/${item?.sample_voice3}`,
                );
                setShowAudioPlayer(true);
              }}>
              <FeatherIcon color={colors.white} name="volume-2" size={25} />
            </GradientButton>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-around',
              marginVertical: spacing(15),
            }}>
            <WhatsAppButton WhatsAppNumber={item?.telecaller_mobile} />
            <PhoneCallButton mobile={item?.telecaller_mobile} />
          </View>
        </>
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
      <CallerDetailsDialog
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
      <AudioPlayer
        visible={showAudioPlayer}
        audioFile={audioFile}
        onClose={() => setShowAudioPlayer(false)}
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
    fontSize: fontSizes.h6,
  },
  subtitleTextStyle: {
    color: colors.white,
    fontSize: fontSizes.subtitle2,
  },
});
