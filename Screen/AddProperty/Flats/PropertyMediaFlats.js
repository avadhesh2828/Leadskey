import React, {useState, useEffect} from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Image,
  Platform,
} from 'react-native';
import CustomTextInput from '../../../Components/CustomTextInput';
import RadioButtonGroups from '../../../Components/radioButtonGroups';
import DocumentPicker from 'react-native-document-picker';
import {colors, isIos, spacing} from '../../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import TextBox from '../../../Components/textBox';
import {AddImage} from '../../../Components/AddImage';
import {LinkShareButton} from '../../../Components/LinkShareButton';
import {ActivityIndicator} from 'react-native-paper';
import {getMediaData, updateProjectsMedia} from '../../../api/auth';
import {useUserInfo} from '../../../contexts/userInfo';
import Loader from '../../../Components/loader';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import PopupView from '../../../Components/popup';

export function PropertyMediaFlats(props) {
  const {
    selected,
    setSelected,
    updateProperties,
    projectId,
    setLoading,
    loading,
  } = props;
  const {onLogin, fcmToken, user} = useUserInfo();
  const mobile = user?.mobile;
  const mpin = user?.mpin;
  const [document, setDocument] = useState(null);
  const [uploadMediaList, setUploadMediaList] = useState([
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
  ]);
  const [brochure, setBrochure] = useState(null);
  const [layout, setLayout] = useState(null);
  const [media, setMedia] = useState({
    website: '',
    youtube: '',
    socialMedia: '',
  });
  const [loadingProject, setLoadingProject] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [uploadPopup, setUploadPopup] = useState(false);

  useEffect(() => {
    getData();
  }, []);

  const onChangeInput = (key, value) => {
    setMedia({...media, [key]: value});
  };

  const onUpload = async index => {
    try {
      const file = await DocumentPicker.pick({
        type: [DocumentPicker.types.images],
        copyTo: 'documentDirectory',
      });
      console.log('file', file, file[0]?.size / 1000);
      if (file[0]?.size / 1000 <= 500) {
        let temp = {
          uri: file[0].fileCopyUri,
          name: file[0].name,
          type: file[0].type,
        };
        // let formData = new FormData();

        // formData.append(temp);
        console.log('file', temp);
        let tempList = [...uploadMediaList];
        tempList[index] = temp;
        setUploadMediaList(tempList);
      } else {
        setUploadPopup(true);
      }
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        // The user canceled the document picker.
      } else {
        throw error;
      }
    }
  };

  const checkValidation = filterData => {
    const {website, youtube, socialMedia} = media;
    console.log(
      "uploadMediaList.length <= 0 && uploadMediaList[0]?.uri !== ''",
      !uploadMediaList[0]?.uri,
    );
    if (!uploadMediaList[0]?.uri) {
      setError(true);
      setErrorMsg('Please upload atleast one images');
      return false;
    }

    // if (!website) {
    //   setError(true);
    //   setErrorMsg('Please enter website link');
    //   return false;
    // }
    // if (!socialMedia) {
    //   setError(true);
    //   setErrorMsg('Please enter social media link');
    //   return false;
    // }
    // if (!youtube) {
    //   setError(true);
    //   setErrorMsg('Please enter youtube link');
    //   return false;
    // }
    // if (!brochure) {
    //   setError(true);
    //   setErrorMsg('Please upload brochure');
    //   return false;
    // }
    // if (!layout) {
    //   setError(true);
    //   setErrorMsg('Please upload layout');
    //   return false;
    // }
    setError(false);
    return true;
  };

  function onPressNext() {
    // setLoadingProject(true);
    const {website, youtube, socialMedia} = media;
    const imageData = new FormData();
    brochure && imageData.append('brochure', brochure);
    layout && imageData.append('layout', layout);

    let tempData =
      uploadMediaList.length > 0 &&
      uploadMediaList.map((item, index) => {
        item?.uri ? imageData.append(`image${index + 1}`, item) : null;
      });
    console.log('imageData', imageData, tempData);
    const body = {
      mobile: mobile,
      mpin: mpin,
      property_id: projectId,
      website: website,
      youtube_link: youtube,
      social_media_link: socialMedia,
    };
    if (checkValidation()) {
      setLoading(true);
      updateProjectsMedia(body, imageData?._parts?.length > 0 ? imageData : '')
        .then(data => {
          console.log('Projects Data  ', data);
          if (data.status) {
            updateProperties();
            // setProjectId(data?.responseData);
            console.log('Projects Data  ', data);
            // props.navigation.navigate(selected, {
            //   projectId: data?.responseData?.property_id,
            // });
          }
        })
        .catch(er => {
          setError(true);
          setErrorMsg('Something went wrong  ....');
          console.log(er);
        })
        .finally(() => {
          setLoading(false);
          setLoadingProject(false);
        });
    }
  }

  const getData = async () => {
    setLoadingProject(true);
    getMediaData(mobile, mpin, projectId)
      .then(async data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let res = data?.responseData?.propety_media_details;

          let temp = [
            {
              id: 1,
              uri: res?.image1
                ? 'https://myleadskey.com/public/image1/' + res?.image1
                : '',
              name: res?.image1 ? res?.image1 : '',
              type: res?.image1 ? 'image/png' : '',
            },
            {
              id: 2,
              uri: res?.image2
                ? 'https://myleadskey.com/public/image2/' + res?.image2
                : '',
              name: res?.image2 ? res?.image2 : '',
              type: res?.image2 ? 'image/png' : '',
            },

            {
              id: 3,
              uri: res?.image3
                ? 'https://myleadskey.com/public/image3/' + res?.image3
                : '',
              name: res?.image3 ? res?.image3 : '',
              type: res?.image3 ? 'image/png' : '',
            },
            {
              id: 4,
              uri: res?.image4
                ? 'https://myleadskey.com/public/image4/' + res?.image4
                : '',
              name: res?.image4 ? res?.image4 : '',
              type: res?.image4 ? 'image/png' : '',
            },
            {
              id: 5,
              uri: res?.image5
                ? 'https://myleadskey.com/public/image5/' + res?.image5
                : '',
              name: res?.image5 ? res?.image5 : '',
              type: res?.image5 ? 'image/png' : '',
            },
            {
              uri: res?.image6
                ? 'https://myleadskey.com/public/image6/' + res?.image6
                : '',
              name: res?.image6 ? res?.image6 : '',
              type: res?.image6 ? 'image/png' : '',
            },
          ];

          setUploadMediaList(temp);
          setBrochure(
            res?.brochure
              ? {
                  uri:
                    'https://myleadskey.com/public/brochures/' + res?.brochure,
                  name: res?.brochure,
                  type: 'image/png',
                }
              : null,
          );
          setLayout(
            res?.layout
              ? {
                  uri: 'https://myleadskey.com/public/layouts/' + res?.layout,
                  name: res?.layout,
                  type: 'image/png',
                }
              : null,
          );
          setMedia({
            website: res?.website ? String(res?.website) : '',
            youtube: res?.youtube_link ? String(res?.youtube_link) : '',
            socialMedia: res?.social_media_link
              ? String(res?.social_media_link)
              : '',
          });
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingProject(false);
      });
  };

  return loadingProject ? (
    <View style={{flex: 1, justifyContent: 'center'}}>
      <Loader large />
    </View>
  ) : (
    <View style={{width: '85%', marginHorizontal: 25, marginTop: 10}}>
      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property Media
      </Text>
      <View>
        {error && (
          <TextBox
            style={{
              fontSize: 16,
              margin: 15,
              color: '#f00',
              textAlign: 'center',
            }}>
            {errorMsg}
          </TextBox>
        )}
      </View>
      <Text style={[styles.inpuTitle, {fontSize: 16}]} numberOfLines={2}>
        Add Images
      </Text>
      {/* <AddImage onPress={() => onUpload()} /> */}
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          flex: 1,
          justifyContent: 'flex-start',
          alignItems: 'center',
          // marginLeft: spacing(10),
        }}>
        {uploadMediaList &&
          uploadMediaList.length > 0 &&
          uploadMediaList.map((item, index) =>
            item?.uri ? (
              <TouchableOpacity
                onPress={() => onUpload(index)}
                style={{
                  // paddingHorizontal: 20,

                  backgroundColor: colors.background,
                  borderWidth: 1,

                  borderColor: 'skyblue',
                  // borderStyle: 'dashed',
                  color: colors.white,
                  // paddingVertical: 10,
                  marginVertical: spacing(10),
                  marginHorizontal: spacing(5),
                  width: '30%',
                  height: spacing(150),
                }}>
                <Image
                  key={index}
                  style={{
                    width: '100%',
                    height: '100%',
                  }}
                  source={{uri: item?.uri}}
                />
              </TouchableOpacity>
            ) : (
              <AddImage
                onPress={() => onUpload(index)}
                isDisable={index > 0 && !uploadMediaList[0]?.uri}
              />
            ),
          )}
      </View>
      <View>
        <CustomTextInput
          value={media?.website}
          placeholder={'Website Link'}
          onChangeText={text => onChangeInput('website', text)}
        />

        <CustomTextInput
          value={media?.socialMedia}
          placeholder={'Social Media'}
          onChangeText={text => onChangeInput('socialMedia', text)}
        />
        <CustomTextInput
          value={media?.youtube}
          placeholder={'Youtube Video'}
          onChangeText={text => onChangeInput('youtube', text)}
        />
      </View>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginVertical: spacing(10),
        }}>
        <TouchableOpacity
          style={{
            width: '40%',
            // marginLeft: spacing(20),
            flexDirection: 'column',
            justifyContent: 'center',
            alignContent: 'center',
          }}
          onPress={async () => {
            try {
              const file = await DocumentPicker.pick({
                type: [DocumentPicker.types.images],
                copyTo: 'documentDirectory',
              });
              console.log('file', file);
              ƒ;
              // const imageData = new FormData();

              // imageData.append('brochure', {
              const imageData = {
                uri: file[0]?.fileCopyUri,
                name: file[0]?.name.slice(0, 30),

                type: file[0]?.type,
              };
              // });

              console.log('file', imageData);
              setBrochure(imageData);
            } catch (error) {
              if (DocumentPicker.isCancel(error)) {
                // The user canceled the document picker.
              } else {
                throw error;
              }
            }
          }}>
          {!brochure ? (
            <Image
              style={{
                width: 40,
                height: 40,
                alignSelf: 'center',
              }}
              source={require('../../../assets/icon_images/pdfUpload.png')}
            />
          ) : (
            <Image
              style={{
                width: spacing(200),
                height: spacing(100),
                alignSelf: 'center',
                // alignSelf: 'center',
                resizeMode: 'contain',
                marginLeft: spacing(10),
                // tintColor: 'skyblue',
              }}
              source={{uri: brochure?.uri}}
            />
          )}
          <Text
            style={{
              fontSize: 14,
              color: colors.white,
              fontWeight: '300',
              textAlign: 'center',
            }}>
            {'Add Brochure'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            width: '40%',
            // marginLeft: spacing(20),
            flexDirection: 'column',
            justifyContent: 'center',
            alignContent: 'center',
          }}
          onPress={async () => {
            try {
              const file = await DocumentPicker.pick({
                type: [DocumentPicker.types.images],
                copyTo: 'documentDirectory',
              });
              console.log('file', file);
              const imageData = {
                uri: file[0]?.fileCopyUri,
                name: file[0]?.name,

                type: file[0]?.type,
              };

              console.log('file', imageData);
              setLayout(imageData);
            } catch (error) {
              if (DocumentPicker.isCancel(error)) {
                // The user canceled the document picker.
              } else {
                throw error;
              }
            }
          }}>
          {!layout ? (
            <Image
              style={{
                width: 40,
                height: 40,
                alignSelf: 'center',
              }}
              source={require('../../../assets/icon_images/pdfUpload.png')}
            />
          ) : (
            <Image
              style={{
                width: spacing(200),
                height: spacing(100),
                alignSelf: 'center',
                // alignSelf: 'center',
                resizeMode: 'contain',
                marginLeft: spacing(10),
                // tintColor: 'skyblue',
              }}
              source={{uri: layout?.uri}}
            />
          )}
          <Text
            style={{
              fontSize: 14,
              color: colors.white,
              fontWeight: '300',
              textAlign: 'center',
            }}>
            {'Add Layout'}
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
        }}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            marginTop: 30,
            borderRadius: 20,
            width: '40%',
            height: 40,
            alignContent: 'center',
            justifyContent: 'center',
          }}>
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() => setSelected(3)}>
            <TextBox style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
              Previous
            </TextBox>
          </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            marginTop: 30,
            borderRadius: 20,
            width: '40%',
            height: 40,
            alignContent: 'center',
            justifyContent: 'center',
          }}>
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() => onPressNext()}>
            <TextBox style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
              Update
            </TextBox>
          </TouchableOpacity>
        </LinearGradient>
      </View>
      <PopupView
        cardStyle={{
          width: '85%',
          padding: spacing(30),
          backgroundColor: colors.background,
          borderRadius: spacing(20),
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
        onRequestClose={() => setUploadPopup(false)}
        visible={uploadPopup}>
        <Text style={[styles.hurryText, {textAlign: 'center'}]}>
          {'Sorry. Your file is too large. Only 1MB is allowed.'}
        </Text>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            marginTop: 30,
            borderRadius: 20,
            width: '40%',
            height: 40,
            alignContent: 'center',
            justifyContent: 'center',
          }}>
          <TouchableOpacity
            onPress={() => setUploadPopup(false)}
            style={styles.button}>
            <Text style={[styles.hurryText, {textAlign: 'center'}]}>
              {'ok'}
            </Text>
          </TouchableOpacity>
        </LinearGradient>
      </PopupView>
    </View>
  );
}

const styles = StyleSheet.create({
  inpuTitle: {
    margin: 10,
    fontSize: 18,
    color: colors.white,
    fontWeight: '500',
    width: '100%',
  },
  dropdown: {
    height: 50,
    backgroundColor: colors.background3,
    // backgroundColor: colors.red,
    // borderColor: '#ced4da',
    // borderWidth: 1,
    borderRadius: 10,
    paddingVertical: isIos ? 10 : undefined,
    marginLeft: 5,
    marginRight: 5,
    // marginVertical: 5,
    paddingHorizontal: spacing(30),
    paddingVertical: 5,
    width: '95%',
    marginVertical: spacing(10),
  },
  placeholderStyle: {
    fontSize: 16,
    color: colors.white,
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
  hurryText: {
    fontSize: 16,
    color: colors.white,

    fontWeight: '500',
    paddingVertical: 5,
  },
});
