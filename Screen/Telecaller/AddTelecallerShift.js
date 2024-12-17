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
  Keyboard,
  ActivityIndicator,
} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';
import {
  colors,
  HORIZONTAL_SPACE,
  isIos,
  SCREEN_WIDTH,
  spacing,
} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Shadow} from 'react-native-shadow-2';
import ConfirmationDialog from '../../Components/confirmationDialog';
import DatePicker from 'react-native-date-picker';
import dateFormat, {dateFormatDDMMYYYYDash} from '../../util/DateFormat';
import ImagePicker from 'react-native-image-crop-picker';
import {Dropdown} from 'react-native-element-dropdown';
import {MultiSelect} from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import DocumentPicker, {
  DirectoryPickerResponse,
  DocumentPickerResponse,
  isInProgress,
  types,
} from 'react-native-document-picker';
import Toast from 'react-native-toast-message';
import {
  getTelecallerProfile,
  telecallerProfileStore,
  updateTelecallerProfile,
} from '../../api/auth';
import Loader from '../../Components/loader';
import GradientButton from '../../Components/button/gradientButton';
import getAppConfig from '../../config/appconfig';
import SoundRecordDialog from '../../Components/SoundRecordDialog';
import LinearGradient from 'react-native-linear-gradient';
import CheckboxGroups from '../../Components/checkboxGroups';

export default function AddTelecallerProfile(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const [voice1, setVoice1] = React.useState([]);
  const [voice2, setVoice2] = React.useState([]);
  const [voice3, setVoice3] = React.useState([]);

  useEffect(() => {
    console.log(JSON.stringify(photo, null, 2));
  }, [photo]);

  useEffect(() => {
    console.log(JSON.stringify(voice1, null, 2));
  }, [voice1]);
  useEffect(() => {
    console.log(JSON.stringify(voice2, null, 2));
  }, [voice2]);

  useEffect(() => {
    console.log(JSON.stringify(voice3, null, 2));
  }, [voice3]);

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

  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const id = user?.inv_id;
  const [tc_profile_id, setTc_profile_id] = useState('');
  const [updating, setUpdating] = useState(false);
  const [data, setData] = useState([]);
  const [showDialog, setShowDialog] = React.useState(false);

  const [name, setName] = useState('');
  const [experience, setExperience] = useState('');
  const [date, setDate] = useState('');

  const [open, setOpen] = useState(false);
  const [qualification, setQualification] = useState({});
  const QualificationList = [
    {label: '10th Class', value: '10thClass'},
    {label: 'Inter', value: 'Inter'},
    {label: 'Dipoloma', value: 'Dipoloma'},
    {label: 'Graduation', value: 'Graduation'},
    {label: 'Post Graduation', value: 'Post Graduation'},
  ];
  const [open2, setOpen2] = useState(false);
  const [languages, setLanguages] = useState([]);
  const languageslist = [
    {label: 'English', value: 'English'},
    {label: 'Hindi', value: 'Hindi'},
    {label: 'Telugu', value: 'Telugu'},
    {label: 'Tamil', value: 'Tamil'},
    {label: 'Kannada', value: 'Kannada'},
    {label: 'Malayalam', value: 'Malayalam'},
    {label: 'Marathi', value: 'Marathi'},
  ];
  console.log('languages', languages);
  const [photo, setPhoto] = useState(null);
  const [selectedRadio1, setSelectedRadio1] = useState([]);

  const [optionsWorkingShifts1, setOptionsWorkingShifts1] = useState([
    {title: 'Pay per Call', value: 1, selected: false},
    {title: 'Dedicated(Salary based)', value: 2, selected: false},
  ]);

  const [selectedRadio2, setSelectedRadio2] = useState([]);

  const [optionsWorkingShifts2, setOptionsWorkingShifts2] = useState([
    {title: 'Shift 1(10 AM - 2PM)', value: 1, selected: false},
    {title: 'Shift 2(2 PM - 6PM)', value: 1, selected: false},
  ]);
  const onPressInvest = () => {
    props.navigation.navigate('Invest');
  };
  function onPressWallet() {
    props.navigation.navigate('Wallet');
  }

  function onPressProject() {
    props.navigation.navigate('MyProjects');
  }

  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
  }

  const [loadingProject, setLoadingProject] = useState(false);
  const [profile, setProfile] = useState([]);
  const [editProfile, setEditProfile] = useState();

  const onPressSelectProject = () => {
    setLoadingProject(true);
    getTelecallerProfile(phone, mpin, id)
      .then(data => {
        if (data.status) {
          if (data.responseData === '') {
            setEditProfile(false);
          } else {
            setProfile(data.responseData);

            setEditProfile(true);
          }
        } else {
          setEditProfile(false);
        }
      })
      .catch(er => {
        setEditProfile(false);
        console.log(er);
      })
      .finally(() => {
        setLoadingProject(false);
      });
  };

  useEffect(() => {
    onPressSelectProject();
    setErrorCode(0);
    setErrorMessage('');
    console.log(`Updating value is ${updating} in the useEffect`);
  }, []);
  useEffect(() => {
    if (profile && editProfile === true) {
      console.log('Profile Data  ', profile);
      setName(profile?.nick_name);
      // console.log('dob is', new Date(profile?.dob));
      setTc_profile_id(profile?.id);
      setDate(new Date(profile?.dob));
      console.log('qualification is', profile?.qualification);
      setQualification({value: profile?.qualification});
      setExperience(profile?.experience);

      setLanguages(profile?.languages?.split(','));
      setPhoto({
        name: `${profile?.photo}`,
        fileCopyUri: `${siteBaseUrl}/public/telecallerPhotos/${profile?.photo}`,
        uri: `${siteBaseUrl}/public/telecallerPhotos/${profile?.photo}`,
      });
      setVoice1({
        name: `${profile?.sample_voice1}`,
        fileCopyUri: `${siteBaseUrl}/public/voice_1/${profile?.sample_voice1}`,
      });
      setVoice2({
        name: `${profile?.sample_voice2}`,
        fileCopyUri: `${siteBaseUrl}/public/voice_2/${profile?.sample_voice2}`,
      });
      setVoice3({
        name: `${profile?.sample_voice3}`,
        fileCopyUri: `${siteBaseUrl}/public/voice_3/${profile?.sample_voice3}`,
      });
    }
  }, [profile, editProfile]);

  function onHome2Press() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home2'})],
      }),
    );
  }
  function onWalletPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Wallet'})],
      }),
    );
  }
  function onSaveEarnPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'SaveEarn'})],
      }),
    );
  }
  function onProjectsPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Projects'})],
      }),
    );
  }

  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [errorCode, setErrorCode] = useState(0);
  console.log('updating', updating);

  function onSubmit(imageData) {
    setUpdating(true);
    setErrorMessage('');
    setError(false);
    const dob = dateFormatDDMMYYYYDash(date);

    // const imageData = new FormData();
    // if (photo?.path) {
    //   imageData.append('photo', {
    //     uri: photo?.path,
    //     name: 'photo.jpg',
    //     filename: 'photo.jpg',
    //     type: photo?.mime,
    //   });
    // }
    // imageData.append('voice_1', {
    //   uri: voice1?.fileCopyUri,
    //   name: 'voice_1.mp3',
    //   type: 'audio/mpeg',
    // });
    // imageData.append('voice_2', {
    //   uri: voice2?.fileCopyUri,
    //   name: 'voice_2.mp3',
    //   type: 'audio/mpeg',
    // });
    // imageData.append('voice_3', {
    //   uri: voice3?.fileCopyUri,
    //   name: 'voice_3.mp3',
    //   type: 'audio/mpeg',
    // });
    console.log('imageData is ', imageData);

    setTimeout(() => {
      telecallerProfileStore(
        phone,
        mpin,
        name,
        dob,
        qualification?.value,
        experience,
        languages,
        imageData,
      )
        .then(data => {
          if (data?.status) {
            Toast.show({
              type: 'success',
              text1: 'Profile Upload successfully',
            });
            props.navigation.goBack();
          } else {
            Toast.show({
              type: 'error',
              text1: 'Profile Update Failed!',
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
          setUpdating(false);
        });
    }, 100);
  }

  function onUpdate(imageData) {
    setUpdating(true);
    setErrorMessage('');
    setError(false);

    const dob = dateFormatDDMMYYYYDash(date);

    console.log('imageData is ', imageData);
    console.log(`Updating value is ${updating} in the onUpdate function top`);
    setTimeout(() => {
      updateTelecallerProfile(
        phone,
        mpin,
        name,
        dob,
        qualification?.value,
        experience,
        languages,
        tc_profile_id,
        imageData,
      )
        .then(data => {
          if (data?.status) {
            Toast.show({
              type: 'success',
              text1: 'Profile Upload successfully',
            });

            props.navigation.goBack();
          } else {
            Toast.show({
              type: 'error',
              text1: 'Profile  not Upload !',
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
          console.log(
            `Updating value is ${updating} in the onUpdate function finally top`,
          );
          setUpdating(false);
          console.log(
            `Updating value is ${updating} in the onUpdate function finally bottom`,
          );
        });
    }, 100);
  }

  function onClick() {
    const dob = dateFormatDDMMYYYYDash(date);
    if (name === '') {
      setErrorMessage('Please enter name');
      return;
    } else if (dob === '') {
      setErrorMessage('Please select Dob');
      return;
    } else if (qualification?.value == '') {
      setErrorMessage('Please select Qualificatin');
      return;
    } else if (experience == '') {
      setErrorMessage('Please enter experience');
      return;
    } else if (languages == '') {
      setErrorMessage('Please select languaue');
      return;
    }
    //  else if (
    //   voice1?.fileCopyUri === '' ||
    //   voice1?.fileCopyUri === undefined
    // ) {
    //   setErrorMessage('Please upload voice-1');
    //   return;
    // }
    //  else if (voice2?.fileCopyUri == '' || voice2?.fileCopyUri == undefined) {
    //   setErrorMessage('Please upload voice-2');
    //   return;
    // } else if (voice3?.fileCopyUri == '' || voice3?.fileCopyUri == undefined) {
    //   setErrorMessage('Please upload voice-3');
    //   return;
    // }
    let hasMedia = false;
    const imageData = new FormData();

    if (photo?.fileCopyUri) {
      // let photoName = photo?.fileCopyUri.split('/');
      // console.log(' photo Name', photoName[photoName?.length - 1]);
      if (photo?.type) {
        hasMedia = true;
        imageData.append('photo', {
          uri: photo?.fileCopyUri,
          name: photo?.name,
          // filename: photoName[photoName?.length - 1],
          type: photo?.type,
        });
      }
    }

    if (voice1?.type) {
      let exten = voice1?.name.split('.');
      console.log('exten ', exten[exten?.length - 1]);
      // if (
      //   exten[exten?.length - 1] === 'mpeg' ||
      //   exten[exten?.length - 1] === 'mpga' ||
      //   exten[exten?.length - 1] === 'mp3' ||
      //   exten[exten?.length - 1] === 'mp4' ||
      //   exten[exten?.length - 1] === 'wav' ||
      //   exten[exten?.length - 1] === 'aac'
      // ) {
      hasMedia = true;
      imageData.append('voice_1', {
        uri: voice1?.fileCopyUri,
        name: voice1?.name,
        type: voice1?.type,
      });
      // } else {
      //   setErrorMessage('Please Upload mpeg,mpga,mp3,mp4,wav,aac files only');
      //   return;
      // }
    }

    if (voice2?.type) {
      let exten = voice2?.name.split('.');
      console.log('exten ', exten[exten?.length - 1]);
      // if (
      //   exten[exten?.length - 1] === 'mpeg' ||
      //   exten[exten?.length - 1] === 'mpga' ||
      //   exten[exten?.length - 1] === 'mp3' ||
      //   exten[exten?.length - 1] === 'mp4' ||
      //   exten[exten?.length - 1] === 'wav' ||
      //   exten[exten?.length - 1] === 'aac'
      // ) {
      hasMedia = true;
      imageData.append('voice_2', {
        uri: voice2?.fileCopyUri,
        name: voice2?.name,
        type: voice2?.type,
      });
      // } else {
      //   setErrorMessage('Please Upload mpeg,mpga,mp3,mp4,wav,aac files only');
      //   return;
      // }
    }
    if (voice3?.type) {
      let exten = voice3?.name.split('.');
      console.log('exten ', exten[exten?.length - 1]);
      // if (
      //   exten[exten?.length - 1] === 'mpeg' ||
      //   exten[exten?.length - 1] === 'mpga' ||
      //   exten[exten?.length - 1] === 'mp3' ||
      //   exten[exten?.length - 1] === 'mp4' ||
      //   exten[exten?.length - 1] === 'wav' ||
      //   exten[exten?.length - 1] === 'aac'
      // ) {
      hasMedia = true;
      imageData.append('voice_3', {
        uri: voice3?.fileCopyUri,
        name: voice3?.name,
        type: voice3?.type,
      });
      // } else {
      //   setErrorMessage('Please Upload mpeg,mpga,mp3,mp4,wav,aac files only');
      //   return;
      // }
    }
    console.log('imageData<<', imageData);
    if (editProfile === false) {
      onSubmit(hasMedia ? imageData : '');
    } else if (editProfile === true) {
      onUpdate(hasMedia ? imageData : '');
    } else {
      console.log('Error in add/update profile', editProfile);
    }
  }

  const pickSingle = (cropit, circular = false, mediaType) => {
    console.log('PickSingle called');
    ImagePicker.openPicker({
      width: 500,
      height: 500,
      cropping: cropit,
      cropperCircleOverlay: circular,
      sortOrder: 'none',
      compressImageMaxWidth: 1000,
      compressImageMaxHeight: 1000,
      compressImageQuality: 1,
      compressVideoPreset: 'MediumQuality',
      includeExif: true,
      cropperStatusBarColor: 'white',
      cropperToolbarColor: 'white',
      cropperActiveWidgetColor: 'white',
      cropperToolbarWidgetColor: '#3498DB',
    })
      .then(image => {
        console.log('received image', image);
        setPhoto(image);
      })
      .catch(e => {
        console.log('Error in pickSingle', e);
        // Alert.alert(e.message ? e.message : e);
      });
  };

  const checkSize = pickerResult => {
    console.log('size<<<', pickerResult, pickerResult.size);
    if (pickerResult.size / 1000 > 500) {
      alert('Maximum file size to upload is 500KB');
      return false;
    }
    return true;
  };

  return (
    <LinearGradient
      start={{x: 0, y: 0}}
      end={{x: 0, y: 1}}
      colors={['#374158', '#272339', '#374158']}
      style={{
        flex: 5,
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      {console.log('Profile data is ', profile)}
      {console.log('editProfile data is ', editProfile)}
      {loadingProject ? (
        // <View style={{justifyContent: 'center'}}>
        <Loader large />
      ) : (
        // </View>
        <ScrollView style={{flex: 1, width: '100%'}}>
          {/* <Text
            style={{
              fontSize: spacing(18),
              color: colors.primary,
              marginTop: spacing(5),
              marginLeft: spacing(20),
            }}>
            I Can Work As
          </Text> */}

          <CheckboxGroups
            title={'Select Shfit'}
            selected={selectedRadio2}
            setSelected={(value, index) => setSelectedRadio2(value, index)}
            options={optionsWorkingShifts2}
            customStyle={{
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          />
        </ScrollView>
      )}
      {/* <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="home2"
          onHomePress={onHomePress}
          onHome2Press={onHome2Press}
          onWalletPress={onWalletPress}
          onProjectsPress={onProjectsPress}
        />
      </View> */}
      <ConfirmationDialog
        visible={showDialog}
        confirmText="Goto Projects"
        hideCancel={true}
        onRequestClose={() => setShowDialog(false)}
        title="You are joined as a Tele-caller successfully ."
        onConfirm={() => {
          props.navigation.navigate('TelecallerTelemarketingProjects');
          setShowDialog(false);
        }}
      />
      {/* <SoundRecordDialog
        visible={showDialog}
        confirmText="Goto Projects"
        hideCancel={true}
        onRequestClose={() => setShowDialog(false)}
        title="You are joined as a Tele-caller successfully ."
        onConfirm={() => {
          props.navigation.navigate('TelecallerTelemarketingProjects');
          setShowDialog(false);
        }}
      /> */}
    </LinearGradient>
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
    fontSize: 16,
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
  container: {
    // borderRadius:10,
    flex: 1,
    // marginHorizontal: 5,
    padding: 5,

    color: 'black',
    // ...boxShadow
  },
  H3Text: {
    fontSize: 16,
    marginLeft: 10,
    marginVertical: 5,
    marginBottom: 0,
    color: colors.white,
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
    paddingVertical: isIos ? 10 : undefined,
    backgroundColor: colors.background,
  },
  dropdown: {
    height: 50,
    backgroundColor: colors.background,
    // backgroundColor: colors.red,
    borderColor: '#ced4da',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: isIos ? 10 : undefined,
    marginLeft: 5,
    marginRight: 5,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  placeholderStyle: {
    fontSize: 16,
    color: colors.gray,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: colors.white,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    backgroundColor: colors.background3,
  },
  icon: {
    marginRight: 5,
    color: colors.gray2,
  },
  selectedStyle: {
    borderRadius: 12,
    backgroundColor: colors.background,
  },
});
