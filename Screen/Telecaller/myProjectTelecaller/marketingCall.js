import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Linking,
} from 'react-native';
import TextBox from '../../../Components/textBox';
import {useUserInfo} from '../../../contexts/userInfo';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_WIDTH,
  spacing,
} from '../../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Shadow} from 'react-native-shadow-2';
import ConfirmationDialog from '../../../Components/confirmationDialog';
// from '../../Components/confirmationDialog';
import GradientButton from '../../../Components/button/gradientButton';
import FeatherIcon from 'react-native-vector-icons/Feather';
import DropDown from '../../../Components/dropDown';
import RadioButtonGroups from '../../../Components/radioButtonGroups';
import DocumentPicker, {
  DirectoryPickerResponse,
  DocumentPickerResponse,
  isInProgress,
  types,
} from 'react-native-document-picker';
import {storeCallDetails} from '../../../api/auth';
import Toast from 'react-native-toast-message';
import Loader from '../../../Components/loader';
import {NavigationActions, StackActions} from 'react-navigation';
import DatePicker from 'react-native-date-picker';
import {dateFormatYYYYMMDD} from '../../../util/DateFormat';
import moment from 'moment';

export default function MarketingCall(props) {
  let item = props?.navigation?.state?.params?.item;
  // const item = props?.navigation?.getParam('item');
  console.log('MarketingCall', item, props.navigation);

  const {user, isRecording, callRecording, onCall, onUploaded} = useUserInfo();
  console.log('Call recording', isRecording, callRecording);
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isUpdating, setUpdating] = useState(false);
  const [cust_mobile, setCust_mobile] = useState('');
  const [showDialog, setShowDialog] = React.useState(false);

  const [cust_name, setCust_name] = useState('');
  const [showUploadButton, setShowUploadButton] = useState(true);
  const options = [
    {title: 'Doctor', value: 'Doctor'},
    {title: 'Engineer', value: 'Engineer'},
    {title: 'IT Employee', value: 'IT Employee'},
    {title: 'Accounts', value: 'Account'},
    {title: 'Private Job', value: 'Private Job'},
    {title: 'Govt. Job', value: 'Govt. Job'},
    {title: 'Bussiness', value: 'Bussiness'},
    {title: 'Others', value: 'Others'},
  ];

  // options[0].value use for default selection
  const [occupation, setOccupation] = useState();

  const [feedback, setFeedback] = useState('');

  const [call_desc, setCall_desc] = useState('');

  const [voice_clip, setVoice] = React.useState([]);

  const [project_id, setProject_id] = useState();
  const [project_type, setProject_type] = useState();
  const [errorMessage, setErrorMessage] = useState('');
  const [dateConst, setDateConst] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    console.log(JSON.stringify(voice_clip, null, 2));
  }, [voice_clip]);

  useEffect(() => {
    // if (isRecording) {
    //   setCust_mobile(callRecording?.cust_mobile);
    //   setProject_id(callRecording?.project_id);
    //   setProject_type(callRecording?.project_type);
    // } else {
    //later  project_id and project_type are set by props.item
    setProject_id(item?.project_id);
    setProject_type(item?.project_type);
    setCust_mobile(item?.cust_mobile);
    console.log('iteem', item);
    setErrorMessage('');
    setOccupation('');
    setFeedback('');
  }, []);
  const handleError = err => {
    if (DocumentPicker.isCancel(err)) {
      console.warn('cancelled');
      // User cancelled the picker, exit any dialogs or menus and move on
    } else if (isInProgress(err)) {
      console.warn(
        'multiple pickers were opened, only the last will be considered',
      );
    } else {
      throw err;
    }
  };

  function onSubmit(recordingData) {
    setUpdating(true);

    storeCallDetails(
      phone,
      mpin,
      cust_mobile,
      cust_name,
      occupation,
      feedback,
      call_desc,
      recordingData,
      item.correlationId,
      dateConst ? moment(dateConst).format('YYYY-MM-DD') : '',
    )
      .then(data => {
        if (data?.status) {
          onUploaded();
          Toast.show({
            type: 'success',
            text1: 'Feedback Upload successfully',
          });
          setShowDialog(true);
        } else {
          Toast.show({
            type: 'error',
            text1: 'Feedback not Upload !',
          });
        }
      })
      .catch(er => {
        console.log(er);
        Toast.show({
          type: 'error',
          text1: 'Error arrive at Server  !',
        });
      })
      .finally(() => {
        // onUploaded();
        setUpdating(false);
      });
  }

  function onClick() {
    setErrorMessage('');
    console.log('feedback', feedback);
    if (
      cust_mobile === '' ||
      cust_mobile.length < 10 ||
      cust_mobile.length > 10
    ) {
      setErrorMessage('Please enter correct mobile details');
      return;
    }
    // else if (occupation === undefined || occupation == '') {
    //   setErrorMessage('Please select Occupation');
    //   return;
    // }
    else if (feedback === undefined || feedback === '') {
      setErrorMessage('Please select feedback');
      return;
    }

    // let hasMedia = false;
    // const recordingData = new FormData();

    // if (voice_clip?.type) {
    //   let exten = voice_clip?.name.split('.');
    //   console.log('exten ', exten[exten?.length - 1]);
    //   // if (
    //   //   exten[exten?.length - 1] === 'mpeg' ||
    //   //   exten[exten?.length - 1] === 'mpga' ||
    //   //   exten[exten?.length - 1] === 'mp3' ||
    //   //   exten[exten?.length - 1] === 'mp4' ||
    //   //   exten[exten?.length - 1] === 'wav' ||
    //   //   exten[exten?.length - 1] === 'aac'
    //   // ) {
    //   hasMedia = true;
    //   recordingData.append('voice_clip', {
    //     uri: voice_clip?.fileCopyUri,
    //     name: voice_clip?.name,
    //     type: voice_clip?.type,
    //   });
    //   // } else {
    //   //   setErrorMessage('Please Upload mpeg,mpga,mp3,mp4,wav,aac files only');
    //   //   return;
    //   // }
    // }

    onSubmit('');
  }

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <View
        style={{
          flexDirection: 'row',
          width: '100%',

          zIndex: 99999,

          backgroundColor: colors.background,
          height: spacing(60),
          elevation: 15,
          borderBottomColor: colors.background3,
          borderBottomWidth: 2,

          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text
          style={{
            fontSize: spacing(18),
            fontWeight: 'bold',
            color: colors.white,
            marginLeft: 10,
          }}>
          Call Feedback
        </Text>
      </View>
      <ScrollView style={{flex: 1, width: '100%'}}>
        {/* <View>
          <View
            style={{
              justifyContent: 'center',
              alignContent: 'center',
              marginTop: spacing(50),
              marginVertical: spacing(10),
              marginHorizontal: '10%',
            }}>
            <TextInput
              selectionColor={colors.white}
              placeholder="Enter  Phone Number"
              placeholderTextColor={colors.gray}
              // multiline
              numberOfLines={1}
              style={{
                marginTop: 10,
                paddingVertical: 5,
                paddingHorizontal: 20,
                borderRadius: 5,
                fontSize: 16,
                borderWidth: 1,
                borderColor: colors.white,
                color: colors.white,
                backgroundColor: colors.background2,
                textAlign: 'auto',
              }}
              // style={styles.TextInputStyle}
              keyboardType="phone-pad"
              value={cust_mobile}
              // placeholderTextColor="#aba9a9"
              onChangeText={text => {
                setCust_mobile(text);
              }}></TextInput>
          </View>

          <View
            style={{
              marginVertical: 10,
              justifyContent: 'space-around',
              flexDirection: 'row',
            }}>
            <GradientButton
              style={{alignItems: 'center', justifyContent: 'center'}}
              onPress={() => {
                setShowDialog(true);
                // props.navigation.navigate('CallReportsDropDown');
              }}>
              <Text
                style={{
                  color: 'white',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                {'   '}Make Call{'   '}
              </Text>
            </GradientButton>
          </View>
        </View> */}
        {/* {isRecording ? ( */}
        <View
          style={{
            paddingTop: 10,
            // backgroundColor: 'blue',
            width: '90%',
            justifyContent: 'center',
            alignItems: 'center',
            marginLeft: spacing(20),
          }}>
          <DropDown
            title={'Select Customer Feedback'}
            placeholder={'Select'}
            value={feedback}
            placeholderStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            inputSearchStyle={{color: colors.background}}
            itemTextStyle={{color: colors.background}}
            onChange={value => {
              setFeedback(value?.value);
              // if (value?.value == 0) {
              //   setShowUploadButton(false);
              // }
            }}
            data={[
              {label: 'No Answer', value: 0},
              {label: 'Interest', value: 1},
              {label: 'Call Again ', value: 2},
              {label: 'Site Visit Request', value: 3},
              {label: 'Not Interested', value: 4},
            ]}
          />
        </View>
        {console.log('feedback', feedback)}
        {feedback == 2 ? (
          <View>
            <TextBox style={{color: colors.white, marginLeft: spacing(25)}}>
              Next Date for Call
            </TextBox>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                paddingTop: 10,
                // backgroundColor: 'blue',

                justifyContent: 'center',
                alignItems: 'center',
                marginHorizontal: spacing(20),
              }}
              onPress={() => setOpen(true)}>
              <View style={{marginRight: -30, zIndex: 10, marginTop: -10}}>
                <Ionicons name="calendar-outline" color="white" size={20} />
              </View>
              <Text
                style={{
                  paddingHorizontal: 20,

                  borderRadius: 10,
                  backgroundColor: colors.background2,
                  borderWidth: 1,
                  fontSize: 16,
                  borderColor: colors.white,
                  textAlign: 'left',
                  color: colors.white,
                  padding: 10,
                  paddingLeft: 40,
                  marginTop: spacing(10),
                  marginBottom: spacing(20),
                  width: '95%',
                }}>
                {' '}
                {dateFormatYYYYMMDD(dateConst)}
              </Text>
              <DatePicker
                modal
                mode="date"
                open={open}
                minimumDate={new Date()}
                date={dateConst || new Date()}
                onConfirm={date => {
                  setOpen(false);
                  setDateConst(date);
                  console.log('date', date, typeof date, dateConst);
                }}
                onCancel={() => {
                  setOpen(false);
                }}
              />
            </TouchableOpacity>
          </View>
        ) : null}
        <View
          style={{
            paddingTop: 10,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {feedback !== 0 ? (
            <>
              <View
                style={{
                  // flexDirection: 'row',
                  width: '90%',
                  // backgroundColor: 'blue',
                }}>
                <TextBox style={{color: colors.white}}>
                  Customer Name (optional)
                </TextBox>
                <TextInput
                  selectionColor={colors.white}
                  placeholder="Customer name"
                  placeholderTextColor={colors.gray}
                  // multiline
                  numberOfLines={1}
                  style={{
                    marginTop: 10,
                    paddingVertical: 5,
                    paddingHorizontal: 20,
                    borderRadius: 5,
                    fontSize: 16,
                    borderWidth: 1,
                    borderColor: colors.white,
                    color: colors.white,
                    backgroundColor: colors.background2,
                    textAlign: 'auto',
                  }}
                  value={cust_name}
                  onChangeText={text => {
                    setCust_name(text);
                  }}
                />
              </View>
              <View
                style={{
                  paddingTop: 10,
                  // backgroundColor: 'blue',
                  width: '95%',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <RadioButtonGroups
                  title={'Occupation'}
                  options={options}
                  selected={occupation}
                  setSelected={setOccupation}
                />
              </View>

              <View
                style={{
                  paddingTop: 10,
                  // backgroundColor: 'blue',
                  width: '90%',
                  justifyContent: 'center',
                  // alignItems: 'center',
                }}>
                <TextBox style={{color: 'white'}}>Call Description</TextBox>
                <TextInput
                  selectionColor={colors.white}
                  placeholder="Write here"
                  placeholderTextColor={colors.gray}
                  multiline
                  numberOfLines={5}
                  style={{
                    marginTop: 10,
                    paddingVertical: 5,
                    paddingHorizontal: 20,
                    borderRadius: 5,
                    fontSize: 16,
                    borderWidth: 1,
                    borderColor: colors.white,
                    color: colors.white,
                    backgroundColor: colors.background2,
                    textAlign: 'auto',
                  }}
                  value={call_desc}
                  onChangeText={text => {
                    setCall_desc(text);
                  }}
                />
                {errorMessage ? (
                  <TextBox style={{color: colors.red, paddingTop: 5}}>
                    {errorMessage}
                  </TextBox>
                ) : null}
              </View>
            </>
          ) : null}
          {/* not show when feedback is not connected */}
          <View
            style={{
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
              paddingHorizontal: '5%',
              paddingTop: 15,
            }}>
            <TextBox>{voice_clip?.name}</TextBox>
          </View>
          {/* {showUploadButton ? (
            <View
              style={{
                // marginHorizontal: '20%',
                marginVertical: 10,
                justifyContent: 'space-around',
                flexDirection: 'row',
              }}>
              <GradientButton
                // disabled={!isRecording}
                onPress={async () => {
                  try {
                    const pickerResult = await DocumentPicker.pickSingle({
                      presentationStyle: 'fullScreen',
                      copyTo: 'cachesDirectory',
                      type: types.audio,
                    });
                    setVoice(pickerResult);
                    console.log('Voice DocumentPicker result ', pickerResult);
                  } catch (e) {
                    handleError(e);
                  }
                }}
                style={{alignItems: 'center', justifyContent: 'center'}}>
                <Text
                  style={{
                    color: 'white',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}>
                  {'   '}Upload Call Record{'   '}
                </Text>
              </GradientButton>
            </View>
          ) : null} */}
          <View
            style={{
              // marginHorizontal: '20%',
              marginVertical: 10,
              justifyContent: 'space-around',
              flexDirection: 'row',
              paddingTop: 10,
            }}>
            <GradientButton
              // disabled={!isRecording}
              onPress={() => {
                onClick();
              }}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: undefined,
                minWidth: 150,
              }}>
              {isUpdating ? (
                <Loader />
              ) : (
                <Text
                  style={{
                    color: 'white',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}>
                  {'   '}Submit{'   '}
                </Text>
              )}
            </GradientButton>
          </View>
        </View>
      </ScrollView>
      <ConfirmationDialog
        visible={showDialog}
        confirmText={'Yes'}
        cancelText={'No'}
        // hideCancel={true}
        onRequestClose={() => setShowDialog(false)}
        title={'Do you want to continue with calling '}
        // "Are you sure to reject this telecaller "
        onConfirm={() => {
          setShowDialog(false);
          props.navigation.dispatch(
            StackActions.reset({
              index: 0,
              actions: [
                NavigationActions.navigate({
                  routeName: 'CallingContact',
                  params: {data: item?.telecallerItem},
                }),
              ],
            }),
          );
        }}
        onCancel={() => {
          setShowDialog(false);
          props.navigation.dispatch(
            StackActions.reset({
              index: 0,
              actions: [
                NavigationActions.navigate({
                  routeName: 'TelecallerTabs',
                }),
              ],
            }),
          );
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
  TextInputStyle: {
    borderRadius: 10,
    borderColor: '#ced4da',
    // width:width-30,
    borderWidth: 1,
    marginLeft: 5,
    marginRight: 5,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: colors.white,
  },
  // const styles = StyleSheet.create({
});
