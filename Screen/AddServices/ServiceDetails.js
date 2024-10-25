// Import necessary dependencies
import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {TextInput, Button, Text, RadioButton} from 'react-native-paper';
import {useFormik} from 'formik';
import {object, string} from 'yup';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {Dropdown} from 'react-native-element-dropdown';
import {useUserInfo} from '../../contexts/userInfo';
import {colors} from '../../constants/appStyles';
import TextBox from '../../Components/textBox';
import {Utils} from '../../Components/Utils';
import {
  addServicesDetails,
  getServicesCategories,
  updateServicesDetails,
} from '../../api/auth';

const ServiceDetails = ({
  setSubmitting,
  setSelectedTab,
  servicesDetailsById,
  setServiceId,
  service_id,
  userList,
}) => {
  const {
    values,
    touched,
    errors,
    setFieldValue,
    handleBlur,
    handleChange,
    setFieldError,
    setFieldTouched,
    isSubmitting,
    isValid,
  } = useFormik({
    initialValues: {
      categories: '',
      serviceName: '',
      companyName: '',
      serviceDescription: '',
      destinationURL: '',
      serviceType: '',
      // user: '',
    },
    validationSchema: object().shape({
      categories: object().required('Please select categories'),
      serviceName: string().trim().required('Please enter service name'),
      companyName: string().trim().required('Please enter company name'),
      serviceDescription: string()
        .trim()
        .required('Please enter service description'),
      destinationURL: string().trim(),
      serviceType: string().trim().required('Please select service type'),
      // user: string().required('Please select user'),
    }),
    // validateOnMount: true,
  });

  const [servicesCategoryList, setServicesCategoryListData] = useState([]);

  const {user} = useUserInfo();
  const profile = user;

  useEffect(() => {
    init();
  }, [profile]);

  useEffect(() => {
    setFieldValue('categories', servicesDetailsById?.category_id);
    setFieldValue('serviceName', servicesDetailsById?.service_name);
    setFieldValue('companyName', servicesDetailsById?.company_name);
    setFieldValue(
      'serviceDescription',
      servicesDetailsById?.description ? servicesDetailsById?.description : '',
    );
    setFieldValue('destinationURL', servicesDetailsById?.destination_url);
    setFieldValue(
      'serviceType',
      servicesDetailsById?.request_option
        ? String(servicesDetailsById?.request_option)
        : '',
    );
    // setFieldValue('user', servicesDetailsById?.user_id);
  }, [servicesDetailsById]);

  console.log('profile<<<', profile);
  // Function to handle login
  const init = async () => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getServicesCategories({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
      });
      if (res?.data?.status) {
        console.log('setServicesCategoryListData', res?.data);
        let tempData = [];
        await res?.data?.message?.map(
          (item, index) =>
            (tempData[index] = {
              service_category_name: item?.service_category_name,
              id: item?.id,
            }),
        );
        // if (tempData?.length === res?.data?.message?.length) {
        setServicesCategoryListData(tempData);
        // }
        console.log('After', res?.data?.message, tempData);
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const checkValidations = () => {
    const {
      categories,
      serviceName,
      companyName,
      serviceType,
      user,
      serviceDescription,
    } = values;

    if (!categories) {
      setFieldTouched('categories', true);
      setFieldError('categories', 'Please select categories');
      return false;
    }

    console.log('serviceDescription.length', serviceDescription.length);
    if (!serviceDescription) {
      setFieldTouched('serviceDescription', true);
      setFieldError('serviceDescription', 'Please enter service description');
      return false;
    }
    if (serviceDescription.length > 5000) {
      setFieldTouched('serviceDescription', true);
      setFieldError(
        'serviceDescription',
        'Service description accept maximum 5000 characters ',
      );
      return false;
    }
    if (!serviceName) {
      setFieldTouched('serviceName', true);
      setFieldError('serviceName', 'Please enter service name');
      return false;
    }

    if (!companyName) {
      setFieldTouched('companyName', true);
      setFieldError('companyName', 'Please enter company name ');
      return false;
    }

    console.log('error', errors, !serviceType, serviceType);
    if (
      // serviceType === '' ||
      // serviceType === null ||
      // serviceType === undefined
      !serviceType
    ) {
      // setFieldTouched('serviceType', true);
      setFieldError('serviceType', 'Please select service type');
      return false;
    }

    return true;
  };

  const onHandleSave = async () => {
    const {
      categories,
      serviceName,
      companyName,
      serviceDescription,
      destinationURL,
      serviceType,
      // user,
    } = values;

    if (checkValidations()) {
      try {
        setSubmitting(true);
        const body = {
          mobile: profile?.mobile,
          mpin: profile?.mpin,
          category_id: categories?.id || categories,
          service_name: serviceName,
          company_name: companyName,
          description: serviceDescription,
          destination_url: destinationURL,
          request_option: Number(serviceType),
          user_id: profile?.inv_id,
          service_id: service_id,
        };

        let res = await (service_id
          ? updateServicesDetails(body)
          : addServicesDetails(body));
        if (res?.data?.status) {
          console.log('addServicesDetails', res?.data?.responseData);
          Toast.show({
            type: 'success',
            text1: 'Add Services successfully!',
          });
        }
        res?.data?.responseData?.service_id
          ? setServiceId(res?.data?.responseData?.service_id)
          : null;
        setSelectedTab(2);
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
      {/* {props.isSubmitting ? <Loader /> : null} */}
      <ScrollView>
        {/* 1st Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}> Category:</Text>
          <Dropdown
            style={styles.dropdownStyle}
            placeholder="Select category"
            containerStyle={{
              width: '100%',
            }}
            labelField={'service_category_name'}
            valueField={'id'}
            value={values.categories}
            data={servicesCategoryList}
            onChange={item => setFieldValue('categories', item)}
            placeholderStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            inputSearchStyle={{color: colors.background}}
            itemTextStyle={{color: colors.background}}
          />
        </View>
        {touched.categories && errors.categories ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.categories}
          </TextBox>
        ) : null}
        {/* <View style={styles.containerMain}>
          <Text style={styles.title}> User:</Text>
          <Dropdown
            labelField={'user_name'}
            valueField={'user_id'}
            placeholder="Select User"
            data={userList}
            value={values.user}
            onChange={item => {
              setFieldValue('user', item?.user_id);
            }}
            style={styles.dropdownStyle}
            itemTextStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            containerStyle={{
              width: '100%',
            }}
          />
        </View>
        {touched.user && errors.user ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.user}
          </TextBox>
        ) : null} */}
        {/* 2nd Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Service Name:</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('serviceName')}
            value={values.serviceName}
            placeholder="Enter Service Name"
          />
        </View>
        {touched.serviceName && errors.serviceName ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.serviceName}
          </TextBox>
        ) : null}
        {/* 3rd Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Company/ORG:</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('companyName')}
            value={values.companyName}
            placeholder="Enter Company Name"
          />
        </View>
        {touched.companyName && errors.companyName ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.companyName}
          </TextBox>
        ) : null}
        {/* 4th Row */}
        <View style={{...Utils.my(10)}}>
          <Text style={styles.title}>Service Description:</Text>
          <TextInput
            mode="outlined"
            onChangeText={handleChange('serviceDescription')}
            value={values.serviceDescription}
            multiline
            numberOfLines={4}
            style={{...Utils.my(10)}}
            placeholder="Enter Service Description"
            maxLength={5000}
          />
        </View>
        {touched.serviceDescription && errors.serviceDescription ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.serviceDescription}
          </TextBox>
        ) : null}
        {/* 6th Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Destination URL:</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('destinationURL')}
            value={values.destinationURL}
            placeholder="Enter Destination URL"
          />
          {touched.destinationURL && errors.destinationURL ? (
            <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
              {errors.destinationURL}
            </TextBox>
          ) : null}
        </View>

        {/* 8th Row */}
        <View>
          <Text style={styles.title}>Select Button Type</Text>
          <RadioButton.Group
            onValueChange={handleChange('serviceType')}
            value={values.serviceType}>
            <View
              style={{
                justifyContent: 'space-around',
                alignItems: 'flex-start',
                flexDirection: 'row',
              }}>
              <View style={styles.containerMain}>
                <RadioButton
                  value="1"
                  uncheckedColor={colors.white}
                  color={colors.white}
                />
                <Text style={styles.title}>Request</Text>
              </View>
              <View style={styles.containerMain}>
                <RadioButton
                  value="2"
                  uncheckedColor={colors.white}
                  color={colors.white}
                />
                <Text style={styles.title}>Download</Text>
              </View>
            </View>
            <View
              style={{
                justifyContent: 'space-around',
                alignItems: 'flex-start',
                flexDirection: 'row',
              }}>
              <View style={styles.containerMain}>
                <RadioButton
                  value="3"
                  uncheckedColor={colors.white}
                  color={colors.white}
                />
                <Text style={styles.title}>Book Now</Text>
              </View>
              <View style={styles.containerMain}>
                <RadioButton
                  value="5"
                  uncheckedColor={colors.white}
                  color={colors.white}
                />
                <Text style={styles.title}>Sign Up</Text>
              </View>
            </View>
            <View
              style={{
                justifyContent: 'space-around',
                alignItems: 'flex-start',
                flexDirection: 'row',
              }}>
              <View style={styles.containerMain}>
                <RadioButton
                  value="4"
                  uncheckedColor={colors.white}
                  color={colors.white}
                />
                <Text style={styles.title}>Book Now(Website URL)</Text>
              </View>
            </View>
          </RadioButton.Group>
        </View>
        {errors?.serviceType ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.serviceType}
          </TextBox>
        ) : null}
        {/* Next Button */}
        <Button
          mode="contained"
          onPress={onHandleSave}
          style={[
            styles.button,
            {...Utils.backgroundColor(colors.background3)},
          ]}>
          Next
        </Button>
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
    alignItems: 'flex-start',
    ...Utils.my(10),
  },
  button: {
    marginBottom: 16,
    color: colors.white,
    marginHorizontal: '30%',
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

export default ServiceDetails;
