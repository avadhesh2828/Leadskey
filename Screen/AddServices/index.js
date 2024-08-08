// Import necessary dependencies
import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {useFormik} from 'formik';

import {object, string} from 'yup';
import Loader from '../../Components/loader';
import ServiceDetails from './ServiceDetails';
import LocationDetails from './LocationDetails';
import ServiceHighlights from './ServiceHighlights';
import MediaDetails from './MediaDetails';
import {getServicesDetailsById, getUsersList} from '../../api/auth';
import {Utils} from '../../Components/Utils';
import {useUserInfo} from '../../contexts/userInfo';
import {TouchableOpacity} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors, spacing} from '../../constants/appStyles';
import onPressTabNavigation from '../../util/navigation';
// import {setServiceDetailsData} from '../../redux/slices/services';

const AddServices = props => {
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
    setSubmitting,
    isSubmitting,
    isValid,
  } = useFormik({
    initialValues: {
      mobile: '',
      userName: '',
    },
    validationSchema: object().shape({
      mobile: string()
        .trim()
        .required()
        .max(10)
        .min(10)
        .matches(/^[6-9]\d{9}$/, 'Invalid Number'),
      userName: string().trim().required(),
    }),
  });

  const navigation = props?.navigation;
  const params = props?.navigation?.state?.params;
  const {user} = useUserInfo();
  const profile = user;
  const [selectedTab, setSelectedTab] = useState(1);
  const [serviceId, setServiceId] = useState('');
  const [servicesDetailsById, setServiceDetailsData] = useState({});
  const [userList, setUserListData] = useState([]);

  console.log('params<<<<,', params?.service_id);

  useEffect(() => {
    init();
  }, [profile]);

  useEffect(() => {
    getServiceDetailsData();
  }, [profile, params?.service_id]);

  useEffect(() => {
    getServiceDetailsData();
  }, []);

  // Function to handle login
  const init = async () => {
    try {
      setSubmitting(true);
      if (params?.service_id) {
        setServiceId(params?.service_id);
      }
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

  const getServiceDetailsData = async () => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      setServiceDetailsData({});
      let res = await getServicesDetailsById({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
        service_id: params?.service_id,
      });
      console.log('params?.service_id,', params, res);
      if (res?.data?.status) {
        onSelectTab(res?.data?.responseData);
        setServiceDetailsData(res?.data?.responseData);
        // setServiceDetailsData(res?.data?.responseData);
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const onSelectTab = data => {
    // let filterData = data?.property_type.filter(
    //   (item, index) => !item.bhk || !item.area || !item.qty || !item.price,
    // );
    console.log('onSelectTab', data);
    if (!data?.service_details?.request_option) {
      setSelectedTab(1);
      return false;
    } else if (!data?.service_details?.contact_no) {
      setSelectedTab(2);
      return false;
    } else if (!data?.offered_services?.length > 0) {
      setSelectedTab(3);
      return false;
    } else if (!data?.service_details?.image1) {
      setSelectedTab(4);
      return false;
    } else {
      setSelectedTab(1);
      return false;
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
        }}>
        <TouchableOpacity
          onPress={() => {
            onPressTabNavigation(
              navigation,
              params?.from === 'publisher'
                ? 'PublisherProperty'
                : 'ServicesListScreen',
            );
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>Service List</Text>
      </View>
      {isSubmitting ? <Loader /> : null}
      {selectedTab === 1 ? (
        <ServiceDetails
          servicesDetailsById={servicesDetailsById?.service_details}
          isSubmitting={isSubmitting}
          setSubmitting={setSubmitting}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          service_id={serviceId}
          userList={userList}
          setServiceId={setServiceId}
        />
      ) : selectedTab === 2 ? (
        <LocationDetails
          servicesDetailsById={servicesDetailsById?.service_details}
          isSubmitting={isSubmitting}
          setSubmitting={setSubmitting}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          service_id={serviceId}
          userList={userList}
        />
      ) : selectedTab === 3 ? (
        <ServiceHighlights
          servicesDetailsById={servicesDetailsById}
          isSubmitting={isSubmitting}
          setSubmitting={setSubmitting}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          service_id={serviceId}
          userList={userList}
        />
      ) : selectedTab === 4 ? (
        <MediaDetails
          servicesDetailsById={servicesDetailsById?.service_details}
          isSubmitting={isSubmitting}
          setSubmitting={setSubmitting}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          service_id={serviceId}
          userList={userList}
          navigation={navigation}
        />
      ) : (
        <ServiceDetails
          servicesDetailsById={servicesDetailsById?.service_details}
          isSubmitting={isSubmitting}
          setSubmitting={setSubmitting}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          service_id={serviceId}
          userList={userList}
        />
      )}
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
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  linkText: {
    textAlign: 'center',
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,
    fontWeight: '600',
  },
});

export default AddServices;
