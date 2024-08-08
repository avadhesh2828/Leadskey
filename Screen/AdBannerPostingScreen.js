import React, {useEffect, useState} from 'react';
import {View, Image, TouchableOpacity, StyleSheet, Text} from 'react-native';
import {TextInput, Button} from 'react-native-paper';
import ImagePicker from 'react-native-image-crop-picker';
import {Dropdown} from 'react-native-element-dropdown';
import Loader from '../Components/loader';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {
  getAdsDetails,
  postAnAdvertisement,
  updateBannerAds,
} from '../api/advertisement';
import onPressTabNavigation from '../util/navigation';
import {useFormik} from 'formik';
import {object, string} from 'yup';
import {colors, spacing} from '../constants/appStyles';
import TextBox from '../Components/textBox';
import {Utils} from '../Components/Utils';
import {screenDropdownList} from '../constants/variables';
import {useUserInfo} from '../contexts/userInfo';
import getAppConfig from '../config/appconfig';
import Ionicons from 'react-native-vector-icons/Ionicons';

const AdBannerPostingScreen = props => {
  const {
    values,
    touched,
    errors,
    handleBlur,
    handleChange,
    setFieldError,
    setFieldTouched,
    setSubmitting,
    isSubmitting,
    isValid,
    setFieldValue,
  } = useFormik({
    initialValues: {
      image: null,
      link: '',
      page: 0,
      user: '',
    },
    validationSchema: object().shape({
      image: object().required(),
      link: string().trim().required(),
      page: string().trim().required(),
      user: string().trim().required(),
    }),
  });

  const {navigation} = props?.navigation;
  const params = props?.navigation?.state?.params;
  const {user} = useUserInfo();

  const profile = user;
  const [disableScreen, setDisableScreen] = useState(false);

  console.log('AdBannerPostingScreen', params);
  useEffect(() => {
    // init();
    if (params?.banner_id) {
      getAdsData();
    }
    if (params?.user_id) {
      setFieldValue('user', params?.user_id);
    }
  }, [profile]);
  // Function to handle login
  const init = async () => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getUsersList({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
      });
      if (res.status) {
        setUserListData(res?.data?.responseData);
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const getAdsData = async () => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getAdsDetails({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
        banner_id: params?.banner_id,
      });
      if (res.status) {
        let temp = {
          uri: `${getAppConfig().siteBaseUrl}/public/bannerads/${
            res?.data?.responseData[0]?.banner_image
          }`,
          name: res?.data?.responseData[0]?.banner_image,
          type: 'jpg',
        };
        // let

        setFieldValue('image', temp);
        setFieldValue('link', res?.data?.responseData[0]?.banner_link);
        setFieldValue('page', res?.data?.responseData[0]?.banner_page_id);
        setDisableScreen(true);
        // setFieldValue('user', params?.user_id);
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const handleImageSelection = async () => {
    try {
      const pickedImage = await ImagePicker.openPicker({
        width: 400,
        height: 150,
        // cropping: true,
      });
      let temp = {
        uri: pickedImage.path,
        name: pickedImage.modificationDate + '.jpg',
        type: pickedImage.mime,
      };
      // let
      setFieldValue('image', temp);
      setFieldTouched('image', false);
      setFieldError('image', '');
    } catch (error) {
      console.log('Error picking image:', error);
    }
  };

  const checkValidations = () => {
    const {image, user, link, page} = values;

    // if (!user) {
    //   setFieldTouched('user', true);
    //   setFieldError('user', 'Please select user');
    //   return false;
    // }

    if (!image) {
      setFieldTouched('image', true);
      setFieldError('image', 'Please select advertisement image');
      return false;
    }

    if (!page) {
      setFieldTouched('page', true);
      setFieldError('page', 'Please select page ');
      return false;
    }

    if (!link) {
      setFieldTouched('link', true);
      setFieldError('link', 'Please enter advertisement link');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    try {
      const {image, user, link, page} = values;
      if (checkValidations()) {
        setSubmitting(true);
        let formData = new FormData();
        formData.append('banner_image', image);
        console.log('formData', image, formData);
        let res = await (params?.banner_id
          ? updateBannerAds
          : postAnAdvertisement)(
          {
            mobile: profile?.mobile,
            mpin: profile?.mpin,
            publisher_id: profile?.inv_id,
            banner_page: page,
            banner_link: link,
            banner_id: params?.banner_id,
          },
          formData,
        );
        if (res) {
          onPressTabNavigation(props?.navigation, 'AdvertisementListScreen');
          Toast.show({
            type: 'success',
            text1: `${
              params?.banner_id ? 'Update' : 'Post'
            } An Ad Successfully`,
          });
        }
      }
    } catch (exception) {
      console.log('error', exception, exception?.response?.data?.message);
      Toast.show({
        type: 'error',
        text1: exception?.response?.data?.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.background}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: spacing(10),
          backgroundColor: colors.background,
        }}>
        <TouchableOpacity
          onPress={() => {
            onPressTabNavigation(
              props?.navigation,
              params?.from === 'publisher'
                ? 'PublisherProperty'
                : 'AdvertisementListScreen',
            );
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>Add Advertisement</Text>
      </View>

      {isSubmitting ? <Loader /> : null}
      <View style={styles.container}>
        {values?.image ? (
          <TouchableOpacity
            onPress={() => handleImageSelection()}
            style={{
              // paddingHorizontal: 20,

              borderWidth: 1,

              borderColor: colors.white,
              borderStyle: 'solid',

              // paddingVertical: 10,

              width: '100%',
              ...Utils.height(150),
              ...Utils.mb(30),
            }}>
            <Image
              style={{
                width: '100%',
                height: '100%',
                resize: 'contain',
              }}
              source={{uri: values?.image?.uri}}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={{
              borderWidth: 1,

              borderColor: colors.white,
              borderStyle: 'dashed',
              color: colors.white,
              // paddingVertical: 10,

              width: '100%',
              ...Utils.height(240),
              justifyContent: 'center',
              alignItems: 'center',
              ...Utils.mb(30),
            }}
            onPress={() => handleImageSelection()}>
            <Image
              style={{
                width: 40,
                height: 50,
                alignSelf: 'center',
                resizeMode: 'contain',
                tintColor: colors.white,
              }}
              source={require('../assets/icon_images/cloud.png')}
            />
            <TextBox
              style={{
                fontSize: 14,
                color: colors.white,
                fontWeight: '300',
                textAlign: 'center',
              }}>
              {'Click Here To Upload Images'}
            </TextBox>
          </TouchableOpacity>
        )}
        <TextBox
          color={colors.primary}
          fontSize={14}
          style={{...Utils.mb(10), ...Utils.mt(-10)}}>
          {'* Please uplod image size 400 X 150'}
        </TextBox>
        {touched.image && errors.image ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.image}
          </TextBox>
        ) : null}
        <Dropdown
          disable={disableScreen}
          labelField={'lable'}
          valueField={'value'}
          placeholder="Select Screen"
          data={screenDropdownList}
          value={values?.page}
          onChange={item => {
            setFieldValue('page', item.value);
            setFieldTouched('page', false);
            setFieldError('page', '');
          }}
          style={{
            backgroundColor: colors.white,
            width: '100%',
            ...Utils.p(8),
            borderColor: colors.background,
            borderWidth: 1,
            ...Utils.mb(20),
            ...Utils.borderRadius(4),
            color: colors.background,
          }}
          placeholderStyle={{color: colors.background}}
          selectedTextStyle={{color: colors.background}}
          inputSearchStyle={{color: colors.background}}
          itemTextStyle={{color: colors.background}}
          containerStyle={{
            width: '92%',
            color: colors.background,
          }}
        />
        {touched.page && errors.page ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.page}
          </TextBox>
        ) : null}
        <TextInput
          label="Advertisement Link"
          value={values?.link}
          onChangeText={handleChange('link')}
          mode="outlined"
          style={styles.input}
        />
        {touched.link && errors.link ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.link}
          </TextBox>
        ) : null}
        {/* Login Button */}
        <Button mode="contained" onPress={handleSubmit} style={styles.button}>
          Submit
        </Button>
      </View>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginBottom: 16,
    ...Utils.backgroundColor(colors.background3),
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,
    fontWeight: '600',
  },
});

export default AdBannerPostingScreen;
