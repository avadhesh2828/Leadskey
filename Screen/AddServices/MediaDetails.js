// Import necessary dependencies
import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Image, Pressable, ScrollView} from 'react-native';
import {useFormik} from 'formik';
import {Utils} from '../../Components/Utils';
import {object, string} from 'yup';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {AddImage} from '../../Components/AddImage';
import {TextInput, Button, Text} from 'react-native-paper';
import ImagePicker from 'react-native-image-crop-picker';

import onPressTabNavigation from '../../util/navigation';
import config from '../../config/appconfig';
import {useUserInfo} from '../../contexts/userInfo';
import {colors} from '../../constants/appStyles';
import {updateServicesImages} from '../../api/auth';
import TextBox from '../../Components/textBox';

const MediaDetails = ({
  setSubmitting,
  setSelectedTab,
  servicesDetailsById,
  service_id,
  navigation,
  userList,
}) => {
  const {user} = useUserInfo();
  const profile = user;
  const {
    values,
    touched,
    errors,
    handleBlur,
    handleChange,
    setFieldError,
    setFieldTouched,
    setFieldValue,
    isSubmitting,
    isValid,
  } = useFormik({
    initialValues: {
      website: servicesDetailsById?.website || '',
      socialMedia: servicesDetailsById?.social_media_link || '',
      youtube: servicesDetailsById?.youtube_link || '',
      mediaList: [
        {
          image: servicesDetailsById?.image1
            ? {
                uri:
                  config().siteBaseUrl +
                  '/public/services/image1/' +
                  servicesDetailsById?.image1,
                name: servicesDetailsById?.image1,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: servicesDetailsById?.image2
            ? {
                uri:
                  config().siteBaseUrl +
                  '/public/services/image2/' +
                  servicesDetailsById?.image2,
                name: servicesDetailsById?.image2,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: servicesDetailsById?.image3
            ? {
                uri:
                  config().siteBaseUrl +
                  '/public/services/image3/' +
                  servicesDetailsById?.image3,
                name: servicesDetailsById?.image3,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: servicesDetailsById?.image4
            ? {
                uri:
                  config().siteBaseUrl +
                  '/public/services/image4/' +
                  servicesDetailsById?.image4,
                name: servicesDetailsById?.image4,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: servicesDetailsById?.image5
            ? {
                uri:
                  config().siteBaseUrl +
                  '/public/services/image5/' +
                  servicesDetailsById?.image5,
                name: servicesDetailsById?.image5,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: servicesDetailsById?.image6
            ? {
                uri:
                  config().siteBaseUrl +
                  '/public/services/image6/' +
                  servicesDetailsById?.image6,
                name: servicesDetailsById?.image6,
                type: 'image/jpeg',
              }
            : {},
        },
      ],
    },
    validationSchema: object().shape({
      // mobile: string()
      //   .trim()
      //   .required()
      //   .max(10)
      //   .min(10)
      //   .matches(/^[6-9]\d{9}$/, 'Invalid Number'),
      // userName: string().trim().required(),
    }),
    validateOnMount: true,
  });

  const handleImagePicker = async index => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: false,
      });
      if (image?.size / 1000000 <= 0.5) {
        onSaveImage(image, index);
      } else {
        Toast.show({
          type: 'error',
          text1: 'Please select image size 1 mb or below!',
        });
      }
    } catch (error) {
      console.log('Image picker error:', error);
    }
  };

  const onSaveImage = (value, index) => {
    const {mediaList} = values;
    let tempObj = [...mediaList];
    console.log('onSaveImage', value);
    tempObj[index] = {
      image: {
        name: value?.path?.split('/').pop(),
        uri: value?.path,
        type: value.mime,
      },
    };
    console.log('Image<<<<<', tempObj);
    setFieldValue('mediaList', tempObj);
  };

  const checkValidations = () => {
    const {mediaList} = values;
    console.log('checkValidations', mediaList, !mediaList[0]?.image?.uri);
    if (!mediaList[0]?.image?.uri) {
      setFieldError('mediaList', 'Please upload atleast one images');
      return false;
    }

    return true;
  };

  const onHandleSave = async () => {
    const {website, socialMedia, youtube, mediaList} = values;
    if (checkValidations()) {
      try {
        setSubmitting(true);
        const body = {
          mobile: profile?.mobile,
          mpin: profile?.mpin,
          service_id: service_id,
          website: website,
          youtube_link: youtube,
          social_media_link: socialMedia,
        };
        const imageData = new FormData();
        let tempData =
          mediaList.length > 0 &&
          mediaList.map((item, index) => {
            item?.image?.uri
              ? imageData.append(`image${index + 1}`, item?.image)
              : null;
          });
        console.log('imageData', mediaList, imageData, tempData);

        let res = await updateServicesImages(
          body,
          imageData?._parts?.length > 0 ? imageData : '',
        );
        if (res) {
          Toast.show({
            type: 'success',
            text1: 'Add Services successfully!',
          });
          onPressTabNavigation(navigation, 'ServicesListScreen');
        }
      } catch (exception) {
        console.log('exception', exception);
        Toast.show({
          type: 'error',
          text1: 'User already exist',
        });
        // Alert.alert(
        //   errorTitle,
        //   errorMsg || 'Failed to send OTP. Please try again later.',
        //   actions,
        // );
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <View style={{flex: 1, padding: 20}}>
      <ScrollView>
        <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
          {values?.mediaList.map((item, index) =>
            item?.image?.uri ? (
              <Pressable
                onPress={() => handleImagePicker(index)}
                style={{
                  borderWidth: 1,
                  borderColor: 'skyblue',

                  color: colors.white,
                  // ...Utils.p(10),
                  ...Utils.my(10),
                  ...Utils.mx(5),
                  width: '30%',
                  ...Utils.height(150),
                }}>
                {console.log('ImageServices<<', item?.image)}
                <Image
                  key={index}
                  style={{
                    width: '100%',
                    height: '100%',
                  }}
                  source={{uri: item?.image?.uri}}
                />
              </Pressable>
            ) : (
              <>
                <AddImage
                  onPress={() => handleImagePicker(index)}
                  isDisable={index > 0 && !values?.mediaList[0]?.image?.uri}
                />
              </>
            ),
          )}
        </View>
        {errors.mediaList ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.mediaList}
          </TextBox>
        ) : null}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Website Link</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('website')}
            value={values.website}
            placeholder="Enter Website Link"
          />
        </View>
        <View style={styles.containerMain}>
          <Text style={styles.title}>Social Media</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('socialMedia')}
            value={values.socialMedia}
            placeholder="Enter Social Media"
          />
        </View>
        <View style={styles.containerMain}>
          <Text style={styles.title}>Youtube </Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('youtube')}
            value={values.youtube}
            placeholder="Enter Youtube Link"
          />
        </View>
        {/* Next Button */}
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Button
            mode="contained"
            onPress={() => setSelectedTab(3)}
            style={[
              styles.button,
              {...Utils.backgroundColor(colors.background3)},
            ]}>
            Previous
          </Button>
          <Button
            onPress={() => onHandleSave()}
            mode="contained"
            style={[
              styles.button,
              {...Utils.backgroundColor(colors.background3)},
            ]}>
            Submit
          </Button>
        </View>
      </ScrollView>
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
    width: '65%',
    ...Utils.height(48),
  },
  containerMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Utils.my(10),
  },
  button: {
    marginBottom: 16,
    color: colors.white,
    width: '30%',
    justifyContent: 'center',
    alignItems: 'center',
    ...Utils.my(30),
  },
  linkButton: {
    color: 'blue',
  },

  logo: {
    ...Utils.width(150),
    ...Utils.height(150),
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    // textAlign: 'center',
    fontWeight: '500',
    color: colors.white,
  },
  linkText: {
    textAlign: 'center',
  },
});

export default MediaDetails;
