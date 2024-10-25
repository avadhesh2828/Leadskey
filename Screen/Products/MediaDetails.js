// Import necessary dependencies
import React from 'react';
import {View, StyleSheet, Image, Pressable, ScrollView} from 'react-native';
import {useFormik} from 'formik';
import {Utils} from '../../Components/Utils';
import {object} from 'yup';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {AddImage} from '../../Components/AddImage';
import {Button} from 'react-native-paper';
import ImagePicker from 'react-native-image-crop-picker';
import {updateProductsImages} from '../../api/products';
import onPressTabNavigation from '../../util/navigation';

import {useUserInfo} from '../../contexts/userInfo';
import {colors} from '../../constants/appStyles';
import TextBox from '../../Components/textBox';
import getAppConfig from '../../config/appconfig';
const MediaDetails = ({
  setSubmitting,
  setSelectedTab,
  productsDetailsById,
  product_id,
  navigation,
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
      mediaList: [
        {
          image: productsDetailsById?.product?.image1
            ? {
                uri:
                  getAppConfig().siteBaseUrl +
                  '/public/products/image1/' +
                  productsDetailsById?.product?.image1,
                name: productsDetailsById?.product?.image1,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: productsDetailsById?.product?.image2
            ? {
                uri:
                  getAppConfig().siteBaseUrl +
                  '/public/products/image2/' +
                  productsDetailsById?.product?.image2,
                name: productsDetailsById?.product?.image2,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: productsDetailsById?.product?.image3
            ? {
                uri:
                  getAppConfig().siteBaseUrl +
                  '/public/products/image3/' +
                  productsDetailsById?.product?.image3,
                name: productsDetailsById?.product?.image3,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: productsDetailsById?.product?.image4
            ? {
                uri:
                  getAppConfig().siteBaseUrl +
                  '/public/products/image4/' +
                  productsDetailsById?.product?.image4,
                name: productsDetailsById?.product?.image4,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: productsDetailsById?.product?.image5
            ? {
                uri:
                  getAppConfig().siteBaseUrl +
                  '/public/products/image5/' +
                  productsDetailsById?.product?.image5,
                name: productsDetailsById?.product?.image5,
                type: 'image/jpeg',
              }
            : {},
        },
        {
          image: productsDetailsById?.product?.image6
            ? {
                uri:
                  getAppConfig().siteBaseUrl +
                  '/public/products/image6/' +
                  productsDetailsById?.product?.image6,
                name: productsDetailsById?.product?.image6,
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
    const {mediaList} = values;
    if (checkValidations()) {
      try {
        setSubmitting(true);
        const body = {
          mobile: profile?.mobile,
          mpin: profile?.mpin,
          product_id: product_id,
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

        let res = await updateProductsImages(
          body,
          imageData?._parts?.length > 0 ? imageData : '',
        );
        if (res) {
          Toast.show({
            type: 'success',
            text1: 'Add products successfully!',
          });
          onPressTabNavigation(navigation, 'ProductsListScreen');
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
    <View style={{flex: 1, padding: 20, backgroundColor: colors.background}}>
      <ScrollView>
        <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
          {values?.mediaList.map((item, index) =>
            item?.image?.uri ? (
              <Pressable
                onPress={() => handleImagePicker(index)}
                style={{
                  borderWidth: 1,
                  borderColor: colors.primary,

                  color: colors.white,
                  // ...Utils.p(10),
                  ...Utils.my(10),
                  ...Utils.mx(5),
                  width: '30%',
                  ...Utils.height(150),
                }}>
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

        {/* Next Button */}
        <View
          style={{
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: 'row',
          }}>
          <Button
            mode="contained"
            onPress={() => setSelectedTab(2)}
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
});

export default MediaDetails;
