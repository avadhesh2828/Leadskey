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
  SCREEN_WIDTH,
  spacing,
} from '../../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from '../../../Components/textBox';
import GradientButton from '../../../Components/button/gradientButton';
import FeatherIcon from 'react-native-vector-icons/Feather';
import ConfirmationDialog from '../../../Components/confirmationDialog';
import {
  sendRequestToTelecaller,
  sendRequestToTelecallerForAuth,
  telecallerRequestStatus,
  telecallerRequestStatusOfAgents,
} from '../../../api/auth';
import {useUserInfo} from '../../../contexts/userInfo';
import Loader from '../../../Components/loader';
import WhatsAppButton from '../../../Components/button/whatsAppButton';
import PhoneCallButton from '../../../Components/button/phoneCallButton';
import GlobleStyles from '../../../Styles/GlobleStyles';
import AudioPlayer from '../../../Components/audioPlayer';
import getAppConfig from '../../../config/appconfig';

export default function TelecallerAssignItem(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const item = props?.item;
  const [showDialog, setShowDialog] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const project_id = item?.project_id;
  const project_type = item?.project_type;
  const telecaller_id = item?.telecaller_id;
  const [sent, setSent] = useState(false);
  const [showAudioPlayer, setShowAudioPlayer] = useState(false);
  const [audioFile, setAudioFile] = useState('');

  function requestStatus() {
    setLoading(true);
    // setError(false);
    // setErrorMsg('');

    telecallerRequestStatusOfAgents(
      phone,
      mpin,
      project_id,
      project_type,
      telecaller_id,
    )
      .then(data => {
        console.log('telecallerRequestStatus', data);
        if (data.message !== 'Request Not Sent') {
          setSent(true);
        }
        // if (data.responseData === 'False') {
        //   setSent(false);
        // } else {
        //   setSent(true);
        // }
      })
      .catch(error => {
        console.log('Error in telecallerRequestStatus', error);
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    // requestStatus();
  }, []);

  function onPressAssign() {
    setAssigning(true);
    // setError(false);
    // setErrorMsg('');

    sendRequestToTelecallerForAuth(phone, mpin, project_id, 're', telecaller_id)
      .then(data => {
        console.log('sendRequestToTelecaller', data);
        if (data.status) {
          setMessage(data?.message);
          // setMessage('Project assigned Successfully');
          setShowDialog(true);
          // requestStatus();
          props.refreshListCallback();
        } else {
          setMessage(data?.message);
          setShowDialog(true);

          // requestStatus();
        }
      })
      .catch(error => {
        console.log('Error in sendRequestToTelecaller', error);
      })
      .finally(() => setAssigning(false));
  }

  console.log('project_id', item);
  return (
    <View style={[GlobleStyles.scrollItem, {marginHorizontal: spacing(10)}]}>
      <View style={{flexDirection: 'row'}}>
        <View style={GlobleStyles.scrollItemViewImage}>
          <Image
            style={GlobleStyles.scrollItemImage}
            source={{
              uri: item?.photo
                ? `${siteBaseUrl}/public/telecallerPhotos/${item.photo}`
                : `${siteBaseUrl}/public/telecallerPhotos/telecaller.jpeg`,
            }}
          />
        </View>
        <View style={{justifyContent: 'center', marginLeft: spacing(15)}}>
          <Text
            style={{
              fontSize: 20,
              color: colors.white,
            }}>
            {item?.nick_name}
          </Text>
        </View>
      </View>
      <View style={{flexDirection: 'row'}}>
        <View
          style={{
            flex: 5,
            // alignItems: 'center',
            // marginBottom: 15,
            // marginTop: 20,
            marginLeft: 15,
          }}>
          <TextBox style={styles.lableText}>
            <Ionicons color={colors.white} name="school" size={spacing(25)} />
            {'  '}
            {item?.qualification}{' '}
          </TextBox>
          <TextBox style={styles.lableText}>
            <Ionicons
              color={colors.white}
              name="person-outline"
              size={spacing(25)}
            />
            {'  '}
            {item?.dob}
          </TextBox>
          <TextBox style={styles.lableText}>
            <Ionicons color={colors.white} name="text" size={spacing(25)} />
            {'  '}
            {item?.languages}{' '}
          </TextBox>
          {/* <TextBox style={styles.lableText}>
            ₹ {'    '}Earning ₹1,80,000 per month{' '}
          </TextBox> */}
          <TextBox style={styles.lableText}>
            <Ionicons
              color={colors.white}
              name="briefcase"
              size={spacing(25)}
            />
            {'   '}Experience :- {item?.experience}
          </TextBox>
        </View>
      </View>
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
          {/* <Text style={{color: 'white', fontWeight: 'bold'}}>Voice 2</Text> */}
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
          {/* <Text style={{color: 'white', fontWeight: 'bold'}}>Voice 3</Text> */}
        </GradientButton>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          marginVertical: spacing(15),
        }}>
        <TouchableOpacity
          disabled={item?.request_status !== 'Request Not Sent'}
          style={{alignItems: 'center'}}
          onPress={() => {
            onPressAssign();
          }}>
          <View
            style={{
              borderWidth: 1,
              borderColor:
                item?.request_status !== 'Request Not Sent'
                  ? colors.gray2
                  : colors.MediumSlateBlue,
              borderRadius: spacing(10),
              flexDirection: 'row',
              paddingVertical: spacing(5),
              paddingHorizontal: spacing(10),
              alignItems: 'center',
            }}>
            <FeatherIcon
              color={
                item?.request_status !== 'Request Not Sent'
                  ? colors.gray2
                  : colors.MediumSlateBlue
              }
              name="send"
              size={spacing(25)}
            />
            <Text
              style={{
                color:
                  item?.request_status !== 'Request Not Sent'
                    ? colors.gray2
                    : colors.MediumSlateBlue,
                fontWeight: 'bold',
              }}>
              {' '}
              {item?.request_status !== 'Request Not Sent'
                ? 'Invited'
                : 'Invite '}
            </Text>
          </View>
        </TouchableOpacity>
        <WhatsAppButton WhatsAppNumber={item?.mobile} />
        <PhoneCallButton mobile={item?.mobile} />
      </View>
      <View
        style={{
          marginHorizontal: '20%',
          marginVertical: 10,
          justifyContent: 'center',
        }}>
        <GradientButton
          disabled={item?.request_status !== 'Request Not Sent'}
          style={{alignItems: 'center', justifyContent: 'center'}}
          onPress={() => {
            onPressAssign();
          }}>
          {assigning ? (
            <Loader />
          ) : (
            <Text
              style={{
                color: 'white',
                fontWeight: 'bold',
                textAlign: 'center',
              }}>
              {item?.request_status !== 'Request Not Sent'
                ? 'Telecaller Requested'
                : 'Assign to Project'}
            </Text>
          )}
        </GradientButton>
      </View>
      <ConfirmationDialog
        visible={showDialog}
        confirmText="OK"
        hideCancel={true}
        onRequestClose={() => setShowDialog(false)}
        title={message}
        onConfirm={() => {
          setShowDialog(false);
        }}
      />
      <AudioPlayer
        visible={showAudioPlayer}
        audioFile={audioFile}
        // onRequestClose={() => setShowAudioPlayer(false)}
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
    fontSize: 18,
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
});
