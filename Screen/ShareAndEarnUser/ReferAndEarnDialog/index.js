import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  TextInput,
  PermissionsAndroid,
  Platform,
  TouchableOpacity,
} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';
import PopupView from '../../../Components/popup';
import Button from '../../../Components/button';
import {colors, fontSizes, spacing} from '../../../constants/appStyles';
import TextBox from '../../../Components/textBox';
import {
  callBackRequests,
  updateShareAndEarn,
  updateShareAndEarnProducts,
  updateShareAndEarnServices,
} from '../../../api/auth';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';
import {ActivityIndicator} from 'react-native-paper';
import MCIcon from 'react-native-vector-icons/MaterialIcons';

const ReferAndEarnDialog = props => {
  const {
    project_id,
    mobile,
    mpin,
    setShowShareProperty,
    screenName,
    shareMobile,
    setShareMobile,
    setModalVisible,
    modalVisible,
    navigation,
    onRequestClose,
  } = props;
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState({});
  const [validate, setValidate] = useState(true);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setShareMobile('');
    setLoading(false);
  }, [screenName]);

  function isValidIndianMobileNumber(mobileNumber) {
    // Define the regular expression pattern
    const regexPattern = /^[6-9]\d{9}$/;

    // Test the mobile number against the pattern
    return regexPattern.test(mobileNumber);
  }

  const checkValidation = () => {
    if (shareMobile === '') {
      setError(true);
      setErrorMessage('Please enter mobile number');
      return false;
    }

    // if (shareMobile.length !== 10) {
    //   setError(true);
    //   setErrorMessage('Please enter valid mobile number');
    //   return false;
    // }

    // if (!isValidIndianMobileNumber(shareMobile)) {
    //   setError(true);
    //   setErrorMessage('Please enter valid mobile number');
    //   return false;
    // }
    setError(false);
    return true;
  };

  const onCallShareProperty = () => {
    let body = {};
    if (screenName === 'properties') {
      body = {
        mobile: mobile,
        mpin: mpin,
        to_wa_number: '0' + cleanMobileNumber(shareMobile),
        property_id: project_id,
      };
    } else if (screenName === 'services') {
      body = {
        mobile: mobile,
        mpin: mpin,
        to_wa_number: '0' + cleanMobileNumber(shareMobile),
        service_id: project_id,
      };
    } else {
      body = {
        mobile: mobile,
        mpin: mpin,
        to_wa_number: '0' + cleanMobileNumber(shareMobile),
        product_id: project_id,
      };
    }
    if (checkValidation()) {
      setLoading(true);
      (screenName === 'properties'
        ? updateShareAndEarn(body)
        : screenName === 'services'
        ? updateShareAndEarnServices(body)
        : updateShareAndEarnProducts(body)
      )
        .then(data => {
          console.log('onCallShareProperty', data);
          if (data?.data?.status) {
            setLoading(false);
            // setData(data.responseData);
            onShareProperty(data?.data?.responseData);
            setShowShareProperty(false);
            setShareMobile('');
            // setLoading(true);
            // Toast.show({
            //   type: 'success',
            //   text1: data.shareMobile,
            // });
            // console.log(
            //   'Real Estate Projects Details in RealEstateDetails  ',
            //   data,
            // );
          } else {
            console.log('data', data);
            setLoading(false);
            setError(true);
            setErrorMessage(
              `${
                data === 'In-Sufficient Budget'
                  ? 'Please add Budget'
                  : 'Requested API failed'
              }`,
            );
          }
        })
        .catch(er => {
          console.log('Toast', er?.response?.data?.message);
          setError(true);
          setLoading(false);
          setErrorMessage(`${er?.response?.data?.message}`);
        })
        .finally(() => {
          console.log('Projects finally bllock');
          setValidate(true);
          setLoading(false);
        });
    }
  };

  const onShareProperty = async item => {
    console.log('Itemm', item);
    const base64Image = await downloadImage(
      item?.image
        ? `https://myleadskey.com/public/image1/${item?.image}`
        : 'https://myleadskey.com/public/assets/img/project.jpg',
    );
    let shareOptions = {};
    if (screenName === 'properties') {
      shareOptions = {
        url: `data:image/png;base64,${base64Image}`,
        title: item?.propery_name,
        message: `Property Name:- ${item?.propery_name} \nLocation :- ${
          item?.city_name + ' ' + item?.state_name
        } \n ${item?.url} \n\n ${item?.expired}
        `,
        social: Share.Social.WHATSAPP,
        whatsAppNumber: '91' + shareMobile,
      };
    } else if (screenName === 'services') {
      shareOptions = {
        url: `data:image/png;base64,${base64Image}`,
        title: item?.service_name,
        message: `Property Name:- ${item?.service_name} \nLocation :- ${
          item?.city_name + ' ' + item?.state_name
        } \n ${item?.url}  \n\n ${item?.expired}`,
        social: Share.Social.WHATSAPP,
        whatsAppNumber: '91' + shareMobile,
      };
    } else if (screenName === 'products') {
      shareOptions = {
        url: `data:image/png;base64,${base64Image}`,
        title: item?.product_name,
        message: `Property Name:- ${item?.product_name} \nLocation :- ${
          item?.city_name + ' ' + item?.state_name
        } \n ${item?.url}  \n\n ${item?.expired}`,
        social: Share.Social.WHATSAPP,
        whatsAppNumber: '91' + shareMobile,
      };
    }
    setLoading(false);
    const shareResponse = await Share.shareSingle(shareOptions);
  };

  const downloadImage = async url => {
    console.log('image1', url);
    const path = RNFS.CachesDirectoryPath + '/property_image.png';

    const base64Image = RNFS.downloadFile({
      fromUrl: url,
      toFile: path,
    })
      .promise.then(async response => {
        if (response.statusCode === 200) {
          const imageFile = await RNFS.readFile(path, 'base64');
          return imageFile;
        } else {
          console.log('Failed to download image');
        }
      })
      .catch(err => {
        console.log(err);
      });
    return base64Image;
  };

  useEffect(() => {
    navigation.addListener('beforeRemove', e => {
      if (e.data.action.type === 'GO_BACK') {
        // Your code here - this runs when the user is navigating back
        shareMobile('');
      }
    });
    // Clean up the event listener on component unmount
    return;
  }, [navigation]);

  function cleanMobileNumber(number) {
    // Remove leading +91 or 0 if present
    number = number.replace(/^(\+91|0)/, '');

    // Remove all non-digit characters (including spaces)
    number = number.replace(/\D/g, '');

    return number;
  }

  return (
    <PopupView
      onRequestClose={data => {
        shareMobile('');
        props.onRequestClose(data);
      }}
      visible={props.visible}
      cardStyle={styles.cardStyle}>
      <View
        style={{
          paddingVertical: spacing(10),
          backgroundColor: colors.background,
          borderRadius: spacing(20),
        }}>
        <View
          style={{
            paddingHorizontal: spacing(20),
            borderBottomColor: colors.lightGray,
            borderBottomWidth: 0.5,
            paddingBottom: spacing(15),
          }}>
          <TextBox
            style={{
              fontSize: fontSizes.body1,
              color: colors.white,
            }}
            type="body1">
            {props.title}
          </TextBox>
        </View>

        <View
          style={{paddingHorizontal: spacing(20), marginVertical: spacing(20)}}>
          {/* <TextBox color="white">Message: </TextBox> */}
          <View
            style={{
              flexDirection: 'row',
              justifyConen: 'space-between',
              alignItems: 'center',
              marginBottom: spacing(30),
            }}>
            <TextInput
              value={shareMobile}
              onChangeText={setShareMobile}
              selectionColor={colors.primary}
              placeholder="Please enter mobile no."
              placeholderTextColor={colors.white}
              keyboardType="numeric"
              // maxLength={10}
              // multiline
              style={{
                paddingHorizontal: 20,
                borderRadius: 10,
                backgroundColor: colors.background2,
                borderWidth: 1,
                fontSize: 12,
                borderColor: validate ? colors.primary : colors.red,
                textAlign: 'left',
                color: colors.white,
                padding: 5,
                width: '80%',
                // margin: 10,
                // marginTop: spacing(15),
                // marginBottom: spacing(30),
                // minHeight: spacing(80),
                // maxHeight: spacing(200),
                // width: '80%',
              }}
            />
            <TouchableOpacity
              // disabled={isLoading}
              // loading={isLoading}
              style={{marginLeft: spacing(10)}}
              onPress={() => {
                onRequestClose();
                navigation?.navigate('Contact', {
                  onRequestClose: () => {
                    setShowShareProperty(true);
                  },
                  onSelectContact: data => {
                    setShowShareProperty(true);
                    setShareMobile(data);
                  },
                });
              }}>
              <MCIcon color={colors.skyblue} name="contacts" size={30} />
            </TouchableOpacity>
          </View>
          {error && (
            <TextBox style={{color: 'red', marginBottom: 10, fontSize: 14}}>
              {errorMessage}
            </TextBox>
          )}
          {isLoading ? (
            <ActivityIndicator size={'large'} color={colors.white} />
          ) : (
            <Button
              // disabled={isLoading}
              // loading={isLoading}
              style={{marginTop: spacing(15)}}
              onPress={() => {
                onCallShareProperty();
              }}>
              {props.confirmText}
            </Button>
          )}
        </View>
      </View>
    </PopupView>
  );
};

ReferAndEarnDialog.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: false,
  showIcon: false,
};

ReferAndEarnDialog.propTypes = {
  cancelText: PropTypes.string,
  confirmText: PropTypes.string,
  onRequestClose: PropTypes.func,
  onConfirm: PropTypes.func,
  onCancel: PropTypes.func,
  loading: PropTypes.bool,
  title: PropTypes.string,
  hideCancel: PropTypes.bool,
  showIcon: PropTypes.bool,
};

export default ReferAndEarnDialog;
