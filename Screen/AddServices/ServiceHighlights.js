// Import necessary dependencies
import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Pressable} from 'react-native';
import {TextInput, Button, Text} from 'react-native-paper';
import {useFormik} from 'formik';

import {object, string} from 'yup';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {ScrollView} from 'react-native-gesture-handler';
import {useUserInfo} from '../../contexts/userInfo';
import {updateServicesHighlights} from '../../api/auth';
import {colors} from '../../constants/appStyles';
import {Utils} from '../../Components/Utils';
import TextBox from '../../Components/textBox';

const ServiceHighlights = ({
  setSubmitting,
  setSelectedTab,
  service_id,
  servicesDetailsById,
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

    isValid,
    setFieldValue,
  } = useFormik({
    initialValues: {
      services: [{service_name: ''}],
      highlights: [{highlight_name: ''}],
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

  useEffect(() => {
    let tempServices = [];
    let tempHighlights = [];
    if (servicesDetailsById?.offered_services?.length > 0) {
      servicesDetailsById?.offered_services.map(item =>
        tempServices.push({service_name: item?.service_name}),
      );
      console.log('tempServices', tempServices);
      setFieldValue('services', tempServices);
    }
    if (servicesDetailsById?.service_highlights?.length > 0) {
      servicesDetailsById?.service_highlights.map(item =>
        tempHighlights.push({highlight_name: item?.highlight_name}),
      );
      setFieldValue('highlights', tempHighlights),
        console.log('tempServices', tempHighlights);
    }
  }, []);

  const addHighlights = () => {
    const {highlights} = values;
    let tempPropertyDetails = [...highlights];

    tempPropertyDetails.push({highlight_name: ''});
    setFieldValue('highlights', tempPropertyDetails);
  };

  const deleteHighlightsItem = value => {
    const {highlights} = values;
    let tempPropertyDetails = [...highlights];
    const tempFilterObj = tempPropertyDetails.filter(
      (item, index) => value !== index,
    );
    console.log('tempFilterObj', tempFilterObj);

    setFieldValue('highlights', tempFilterObj);
  };

  const addServices = () => {
    const {services} = values;
    let tempPropertyDetails = [...services];

    tempPropertyDetails.push({service_name: ''});
    setFieldValue('services', tempPropertyDetails);
  };

  const deleteServicesItem = value => {
    const {services} = values;
    let tempPropertyDetails = [...services];
    const tempFilterObj = tempPropertyDetails.filter(
      (item, index) => value !== index,
    );
    console.log('tempFilterObj', tempFilterObj);

    setFieldValue('services', tempFilterObj);
  };

  const setHighlightsList = (value, index) => {
    const {highlights} = values;
    let tempObj = [...highlights];

    tempObj[index].highlight_name = value;
    console.log('setHighlightsList', tempObj);
    setFieldValue('highlights', tempObj);
  };

  const setServicesList = (value, index) => {
    const {services} = values;
    let tempObj = [...services];

    tempObj[index].service_name = value;
    console.log('setHighlightsList', tempObj);
    setFieldValue('services', tempObj);
  };

  const checkValidations = () => {
    const {services} = values;
    if (!services[0]?.service_name) {
      setFieldError('services', 'Please select atleast one service');
      return false;
    }

    return true;
  };

  const onHandleSave = async () => {
    if (checkValidations()) {
      try {
        setSubmitting(true);
        const body = {
          mobile: profile?.mobile,
          mpin: profile?.mpin,
          service_id: service_id,
          services: values.services,
          highlights: values.highlights,
        };
        console.log('body', body);
        let res = await updateServicesHighlights(body);
        if (res) {
          Toast.show({
            type: 'success',
            text1: 'Add Services successfully!',
          });
          setSelectedTab(4);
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
        {/* 1st Row */}

        {/* 2nd Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Service</Text>
        </View>
        {values?.services &&
          values?.services.map((item, index) => (
            <View style={styles.containerMain}>
              <TextInput
                mode="outlined"
                style={styles.input}
                onChangeText={value => setServicesList(value, index)}
                value={item?.service_name}
                placeholder="Enter Service Name"
              />

              {values.services.length === index + 1 ? (
                <Pressable onPress={() => addServices()}>
                  <MCIcon name="plus" size={30} color={colors.white} />
                </Pressable>
              ) : null}
              {values.services.length > 1 ? (
                <Pressable onPress={() => deleteServicesItem(index)}>
                  <MCIcon name="delete" size={30} color={colors.white} />
                </Pressable>
              ) : null}
            </View>
          ))}
        {errors.services ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.services}
          </TextBox>
        ) : null}
        {/* 3rd Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Highlights</Text>
        </View>

        {/* 3rd Row */}
        {values?.highlights &&
          values?.highlights.map((item, index) => (
            <View style={styles.containerMain}>
              <TextInput
                mode="outlined"
                style={styles.input}
                onChangeText={value => setHighlightsList(value, index)}
                value={item.highlight_name}
                placeholder="Enter Company Name"
              />
              {values.highlights.length === index + 1 ? (
                <Pressable onPress={() => addHighlights()}>
                  <MCIcon name="plus" size={30} color={colors.white} />
                </Pressable>
              ) : null}
              {values.highlights.length > 1 ? (
                <Pressable onPress={() => deleteHighlightsItem(index)}>
                  <MCIcon name="delete" size={30} color={colors.white} />
                </Pressable>
              ) : null}
            </View>
          ))}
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
            onPress={() => setSelectedTab(2)}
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
    width: '65%',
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

export default ServiceHighlights;
