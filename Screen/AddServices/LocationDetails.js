// Import necessary dependencies
import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {TextInput, Button, Text} from 'react-native-paper';
import {useFormik} from 'formik';
import {object, string} from 'yup';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {Dropdown} from 'react-native-element-dropdown';

import {
  getCityList,
  getStateList,
  updateServicesContactDetails,
} from '../../api/auth';
import {colors} from '../../constants/appStyles';
import TextBox from '../../Components/textBox';
import {Utils} from '../../Components/Utils';
import {useUserInfo} from '../../contexts/userInfo';

const LocationDetails = ({
  setSubmitting,
  setSelectedTab,
  service_id,
  servicesDetailsById,
  userList,
}) => {
  // const userProfile = useSelector(state => state?.home?.usersProfile);
  // const profile = JSON.parse(userProfile);
  const {
    values,
    touched,
    errors,
    handleBlur,
    handleChange,
    setFieldError,
    setFieldTouched,

    isValid,
    setFieldValue,
  } = useFormik({
    initialValues: {
      state: {},
      city: {},
      address: '',
      pincode: '',
      mobile: '',
      email: '',
      latitude: '',
      longitude: '',
    },
    validationSchema: object().shape({
      state: object().required('Please select state'),
      city: object().required('Please select city'),
      mobile: string().trim().required('Please enter contact no.'),
    }),
    // validateOnMount: true,
  });

  const [statesList, setStatesListData] = useState([]);
  const [cityList, setCityListData] = useState([]);

  const {user} = useUserInfo();
  const profile = user;

  useEffect(() => {
    init();
  }, [profile]);

  useEffect(() => {
    setFieldValue('address', servicesDetailsById?.address);
    setFieldValue('pincode', servicesDetailsById?.pincode);
    setFieldValue('mobile', servicesDetailsById?.contact_no);
    setFieldValue('email', servicesDetailsById?.email);
    setFieldValue('latitude', servicesDetailsById?.lattitude);
    setFieldValue('longitude', servicesDetailsById?.longitude);
  }, [servicesDetailsById]);

  // // Function to handle login
  const init = async () => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getStateList(profile?.mobile, profile?.mpin);
      if (res?.status) {
        console.log('States List', res);

        // if (tempData?.length === res?.message?.length) {
        setStatesListData(res?.responseData?.States);
        if (servicesDetailsById?.state_id) {
          let tempObj = res?.responseData?.States.filter(
            (item, index) => item?.id === servicesDetailsById?.state_id,
          );
          console.log('tempObj', tempObj[0]);
          // if (tempObj[0]) {
          setFieldValue('state', tempObj[0]);
          getCityListData(servicesDetailsById?.state_id);
          // }
        }

        // }
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const getCityListData = async id => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      // dispatch(refreshCityListData());
      let res = await getCityList(profile?.mobile, profile?.mpin, id);
      if (res?.status) {
        console.log('setServicesCategoryListData', res);

        // if (tempData?.length === res?.message?.length) {
        setCityListData(res?.responseData?.Cities);
        if (servicesDetailsById?.city_id) {
          let tempObj = res?.responseData?.Cities.filter(
            (item, index) => item?.id === servicesDetailsById?.city_id,
          );
          console.log('tempObj', tempObj[0], tempObj);
          // if (tempObj?.lenght > 0) {
          setFieldValue('city', tempObj[0]);
          // }
        }
        // }
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const checkValidations = () => {
    const {state, city, mobile} = values;
    if (Object.keys(state).length === 0) {
      // setFieldTouched('state', true);
      setFieldError('state', 'Please select state');
      return false;
    }

    if (Object.keys(city).length === 0) {
      // setFieldTouched('city', true);
      setFieldError('city', 'Please select city');
      return false;
    }

    if (!mobile) {
      setFieldTouched('mobile', true);
      setFieldError('mobile', 'Please enter contact no.');
      return false;
    }

    return true;
  };

  const onHandleSave = async () => {
    const {state, city, address, pincode, mobile, email, latitude, longitude} =
      values;

    // if (mobile.length !== 10) {
    //   setFieldTouched('mobile', true);
    //   setFieldError('mobile', 'Please enter valid mobile number');
    //   return;
    // }
    if (checkValidations()) {
      try {
        const body = {
          mobile: profile?.mobile,
          mpin: profile?.mpin,
          state_id: state?.id,
          city_id: city?.id,
          address: address,
          pincode: pincode,
          contact_no: mobile,
          email: email,
          lattitude: latitude,
          longitude: longitude,
          service_id: service_id,
        };

        let res = await updateServicesContactDetails(body);
        if (res) {
          Toast.show({
            type: 'success',
            text1: 'Add contact Details successfully!',
          });
          setSelectedTab(3);
        }
      } catch (exception) {
        console.log('exception', exception);
        Toast.show({
          type: 'error',
          text1: 'Failed to add contact details',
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
        {/* 1st Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}> State</Text>
          <Dropdown
            style={styles.dropdownStyle}
            placeholder="Select state"
            containerStyle={{
              width: '100%',
            }}
            labelField={'name'}
            valueField={'id'}
            value={values?.state}
            data={statesList}
            onChange={item => {
              setFieldValue('city', {});
              setCityListData([]);
              setFieldValue('state', item);
              getCityListData(item.id);
            }}
            placeholderStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            inputSearchStyle={{color: colors.background}}
            itemTextStyle={{color: colors.background}}
          />
        </View>
        {errors.state ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.state}
          </TextBox>
        ) : null}
        {console.log('checkValidations', errors)}
        <View style={styles.containerMain}>
          <Text style={styles.title}> City</Text>
          <Dropdown
            style={styles.dropdownStyle}
            placeholder="Select city"
            containerStyle={{
              width: '100%',
            }}
            labelField={'name'}
            valueField={'id'}
            value={values?.city}
            data={cityList}
            onChange={item => setFieldValue('city', item)}
            placeholderStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            inputSearchStyle={{color: colors.background}}
            itemTextStyle={{color: colors.background}}
          />
        </View>
        {errors.city ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.city}
          </TextBox>
        ) : null}
        {/* 4th Row */}
        <View style={{...Utils.my(10)}}>
          <Text style={styles.title}>Address</Text>
          <TextInput
            mode="outlined"
            onChangeText={handleChange('address')}
            value={values.address}
            multiline
            numberOfLines={4}
            style={{...Utils.my(10)}}
            placeholder="Enter address"
          />
        </View>

        {/* 6th Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Pincode</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('pincode')}
            value={values.pincode}
            placeholder="Enter pincode"
            inputMode="numeric"
            maxLength={6}
          />
        </View>

        <View style={styles.containerMain}>
          <Text style={styles.title}>Contact No.</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('mobile')}
            value={values.mobile}
            maxLength={10}
            inputMode="numeric"
            placeholder="Enter mobile number"
          />
        </View>
        {touched.mobile && errors.mobile ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.mobile}
          </TextBox>
        ) : null}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Email</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('email')}
            value={values.email}
            placeholder="Enter email id"
          />
        </View>

        {/* 6th Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Latitude</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('latitude')}
            value={values.latitude}
            placeholder="Enter latitude"
          />
        </View>

        <View style={styles.containerMain}>
          <Text style={styles.title}>Longitude</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('longitude')}
            value={values.longitude}
            placeholder="Enter longitude"
          />
        </View>

        {/* Next Button */}
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Button
            mode="contained"
            onPress={() => setSelectedTab(1)}
            style={[
              styles.button,
              {...Utils.backgroundColor(colors.background3)},
            ]}>
            Previous
          </Button>
          <Button
            mode="contained"
            onPress={() => onHandleSave()}
            style={[
              styles.button,
              {...Utils.backgroundColor(colors.background3)},
            ]}>
            Next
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
  logoComponenet: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    ...Utils.width(150),
    ...Utils.height(150),
    marginBottom: 20,
  },
  dropdownStyle: {
    backgroundColor: colors.white,
    width: '62%',
    ...Utils.p(6),
    borderColor: colors.borderGray,
    borderWidth: 1,
    ...Utils.borderRadius(4),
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

export default LocationDetails;
