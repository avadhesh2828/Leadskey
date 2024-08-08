// screens/ProfileScreen.js
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import {TextInput, Button, Avatar, ActivityIndicator} from 'react-native-paper';
import ImagePicker from 'react-native-image-crop-picker';
import {Dropdown} from 'react-native-element-dropdown';
import {useFormik} from 'formik';
import {Utils} from '../Components/Utils';
import Loader from '../Components/loader';
import onPressTabNavigation from '../util/navigation';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  agentsSubscriptionFee,
  updateAuthAgentProfile,
  buySubscriptionAgent,
  getAgentProfileDetails,
} from '../api/auth';
import SubscriptionPopup from '../Components/SubscriptionPopup';
import RazorPayAgents from '../Services/razorPayAgents';
import {v4 as uuidv4} from 'uuid';
import TextBox from '../Components/textBox';
import {getCityList, getStateList} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import {colors, spacing} from '../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import getAppConfig from '../config/appconfig';

const experienceList = [
  {label: '0 Year', value: '0 year'},
  {label: '1 Year', value: '1 year'},
  {label: '2 Years', value: '2 years'},
  {label: '3 Years', value: '3 years'},
  {label: '4 Years', value: '4 years'},
  {label: '5 Years', value: '5 years'},
  {label: 'More then 5 years', value: ' More then 5 years'},
];

const teamSizesList = [
  {label: '1-10', value: '1-10'},
  {label: '10-20', value: '10-20'},
  {label: '20-30', value: '20-30'},
  {label: '30-40', value: '30-40'},
  {label: '40-50', value: '40-50'},
  {label: 'Above 50', value: 'Above 50'},
];

// const validationSchema = object().shape({
//   city: string().trim().required(),

//   pincode: string()
//     .trim()
//     .required('Pincode is required')
//     .max(6, 'Pincode must be 6 digits')
//     .min(6)
//     .matches(/^[1-9][0-9]{5}$/, 'Invalid Pincode'),
//   residencyType: string().trim(),
// });

const AgentProfile = props => {
  const {user} = useUserInfo();
  const profile = user;
  const navigation = props?.navigation;
  const [statesList, setStatesListData] = useState([]);
  const [cityList, setCityListData] = useState([]);
  const [agentsPackagesList, setAgentsPackagesList] = useState([]);
  const params = props?.navigation?.state?.params;
  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());
  const CashfreeAdsPaymentsAgentsRef = useRef();
  const [isPackLoading, setIsPackLoading] = useState(true);
  const [payType, setPayType] = useState(1);
  const [amount, setAmount] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAgents, setSelectedAgents] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [packId, setPackId] = useState();
  const {
    values,
    touched,
    errors,
    handleBlur,
    handleChange,
    setFieldValue,
    isValid,
    setSubmitting,
    isSubmitting,
    setFieldError,
  } = useFormik({
    initialValues: {
      name: '',
      email: '',
      state: {},
      city: {},
      profileImage: {},
      mobile: '',
      address: '',
      experience: {},
      company: '',
      teamSize: {},
      aboutMe: '',
      organisation: [''],
      user: '',
    },
    // validationSchema,
    // enableReinitialize: true,
    validateOnMount: true,
  });

  // useEffect(() => {
  //   setFieldValue('name', usersProfileData?.executive_name);
  //   setFieldValue('email', usersProfileData?.email);
  //   setFieldValue('mobile', usersProfileData?.executive_mobile);
  //   setFieldValue('address', usersProfileData?.address);
  //   setFieldValue(
  //     'profileImage',
  //     usersProfileData?.profile_photo
  //       ? {
  //           uri:
  //             config.apiBaseUrl +
  //             '/public/exephotos/' +
  //             usersProfileData?.profile_photo,
  //           name: usersProfileData?.profile_photo,
  //           type: 'image/jpeg',
  //         }
  //       : {},
  //   );
  // }, [usersProfileData]);

  useEffect(() => {
    init();
    if (params?.user_id) {
      setFieldValue('user', params?.user_id);
    }
  }, [profile]);

  console.log('usersProfileData', values.profileImage);
  const init = async usersProfileData => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getStateList(profile?.mobile, profile?.mpin);
      if (res?.status) {
        console.log('States List', res);

        // if (tempData?.length === res?.message?.length) {
        setStatesListData(res?.responseData?.States);
        getData(res?.responseData?.States);
        // if (usersProfileData?.state_id) {
        //   let tempObj = res?.responseData?.States.filter(
        //     (item, index) => item?.id === usersProfileData?.state_id,
        //   );
        //   console.log('tempObj', tempObj[0]);
        //   // if (tempObj[0]) {
        //   setFieldValue('state', tempObj[0]);
        //   getCitiesList(usersProfileData?.state_id);
        //   // }
        // }

        // }
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const getData = async tempState => {
    setSubmitting(true);
    getAgentProfileDetails(profile?.mobile, profile?.mpin)
      .then(async data => {
        console.log('Projects Data<<<<<<', data, tempState);
        if (data.status) {
          let res = data?.responseData;
          let stateData = res?.state
            ? tempState.filter((item, index) => res?.state === item?.id)
            : '';
          let cityData = '';
          console.log('stateData  ', stateData);
          if (stateData) {
            setSubmitting(true);
            getCityList(profile?.mobile, profile?.mpin, stateData[0]?.id)
              .then(data => {
                console.log('Projects Data  ', data);
                if (data.status) {
                  let tempCity = [];

                  data?.responseData?.Cities?.map((item, index) =>
                    tempCity.push({name: item?.name, id: item?.id}),
                  );
                  setCityListData(tempCity);

                  cityData = res?.city
                    ? tempCity.filter((item, index) => res?.city === item?.id)
                    : '';
                  // onChangeInput('city', cityData[0]?.lable ? String(cityData[0]?.label) : '')
                  // onChangeInput('cityId', cityData[0]?.value ? String(cityData[0]?.value) : '')
                }
              })
              .catch(er => {
                console.log(er);
              })
              .finally(() => {
                let organisationList = [''];
                if (res?.previous_companies?.length > 0) {
                  organisationList = res?.previous_companies?.split(',');
                } else {
                  organisationList = [''];
                }
                setFieldValue('email', res?.email ? String(res?.email) : '');
                setFieldValue('state', stateData[0] ? stateData[0] : {});
                setFieldValue('city', cityData[0] ? cityData[0] : {});
                setFieldValue(
                  'address',
                  res?.address ? String(res?.address) : '',
                );
                setFieldValue(
                  'experience',
                  res?.experience ? String(res?.experience) : '',
                );
                setFieldValue(
                  'company',
                  res?.company_name ? String(res?.company_name) : '',
                );
                setFieldValue(
                  'teamSize',
                  res?.team_size ? String(res?.team_size) : '',
                );
                setFieldValue(
                  'aboutMe',
                  res?.about_me ? String(res?.about_me) : '',
                );
                setFieldValue('organisation', organisationList);
                setFieldValue(
                  'profileImage',
                  res?.auth_agent_photo
                    ? {
                        uri:
                          getAppConfig().siteBaseUrl +
                          '/public/authagentPhotos/' +
                          res?.auth_agent_photo,
                        name: res?.auth_agent_photo,
                        type: 'image/jpeg',
                      }
                    : {},
                );
              });
          }
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  const getCitiesList = async id => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      //refreshCityListData();
      let res = await getCityList(profile?.mobile, profile?.mpin, id);
      if (res?.status) {
        console.log('setServicesCategoryListData', res);

        // if (tempData?.length === res?.message?.length) {
        setCityListData(res?.responseData?.Cities);
        // if (usersProfileData?.city_id) {
        //   let tempObj = res?.responseData?.Cities.filter(
        //     (item, index) => item?.id === usersProfileData?.city_id,
        //   );
        //   console.log('tempObj', tempObj[0], tempObj);
        //   // if (tempObj?.lenght > 0) {
        //   setFieldValue('city', tempObj[0]);
        //   }
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const handleImagePicker = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 400,
        compressImageMaxHeight: 400,
        compressImageMaxWidth: 300,
        cropping: false,
        quality: 0.8,
      });
      if (image?.size / 1000000 <= 0.5) {
        onSaveImage(image);
      } else {
        Toast.show({
          type: 'error',
          text1: 'Please select image size 50 mb or below!',
        });
      }
    } catch (error) {
      console.log('Image picker error:', error);
    }
  };

  const onSaveImage = value => {
    const {profileImage} = values;

    let tempObj = {
      name: value?.path?.split('/').pop(),
      uri: value?.path,
      type: value.mime,
    };
    console.log('Image<<<<<', tempObj);
    setFieldValue('profileImage', tempObj);
  };

  const checkValidations = () => {
    const {state, city, address, name, email, profileImage, user} = values;

    // if (!user) {
    //   // setFieldTouched('pincode', true);
    //   setFieldError('user', 'Please select user');
    //   return false;
    // }
    if (!email) {
      // setFieldTouched('pincode', true);
      setFieldError('email', 'Please enter email');
      return false;
    }
    if (Object.keys(profileImage).length === 0) {
      // setFieldTouched('state', true);
      setFieldError('profileImage', 'Please upload profile Image');
      return false;
    }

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

    if (!address) {
      // setFieldTouched('address', true);
      setFieldError('address', 'Please enter address');
      return false;
    }

    return true;
  };

  const handleProfileSubmit = async () => {
    const {
      state,
      city,
      address,
      name,
      email,
      profileImage,
      user,
      company,
      teamSize,
      organisation,
      aboutMe,
      experience,
    } = values;
    if (checkValidations()) {
      try {
        const imageData = new FormData();

        imageData.append('photo', profileImage);
        console.log('profileImage', profileImage, imageData);
        const body = {
          mobile: profile?.mobile,
          mpin: profile?.mpin,
          state_id: state?.id,
          city_id: city?.id,
          address: address,
          email: email,
          experience: experience?.value,
          company_name: company,
          team_size: teamSize?.value,
          previous_companies: organisation.filter((item, index) => item !== ''),
          about_me: aboutMe,
        };
        // console.log('profile_photo', body, imageData);
        let res = await updateAuthAgentProfile(
          body,
          imageData?._parts?.length > 0 ? imageData : '',
        );
        if (params?.from !== 'home') {
          getAgentsPackages(user);
        }
        console.log('profile_photo', res);
        if (res) {
          Toast.show({
            type: 'success',
            text1: 'Add agent successfully!',
          });
        }
      } catch (exception) {
        console.log('exception', exception);
        Toast.show({
          type: 'error',
          text1: 'Failed to add agent',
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

  const addOrganisation = () => {
    const {organisation} = values;
    let tempPropertyDetails = [...organisation];

    tempPropertyDetails.push('');
    setFieldValue('organisation', tempPropertyDetails);
  };

  const deleteOrganisationItem = value => {
    const {organisation} = values;
    let tempPropertyDetails = [...organisation];
    const tempFilterObj = tempPropertyDetails.filter(
      (item, index) => value !== index,
    );
    console.log('tempFilterObj', tempFilterObj);

    setFieldValue('organisation', tempFilterObj);
  };

  const setOrganisationList = (value, index) => {
    const {organisation} = values;
    let tempObj = [...organisation];

    tempObj[index] = value;
    console.log('setOrganisationList', tempObj);
    setFieldValue('organisation', tempObj);
  };

  const getAgentsPackages = async userId => {
    try {
      setIsLoading(true);
      setModalVisible(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await agentsSubscriptionFee(profile?.mobile, profile?.mpin);

      console.log('getAgentsPackages<<<', res);
      if (res.status) {
        setSelectedAgents(userId);
        // setSelectedCategory(categoryId);
        setAgentsPackagesList(res?.responseData);
      }
      console.log('User Data', res);
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setIsLoading(false);
    }
    // Implement your login logic here
  };

  const zeroPaySubscription = async packId => {
    try {
      setIsLoading(true);
      setModalVisible(false);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await buySubscriptionAgent(
        profile?.mobile,
        profile?.mpin,
        packId,
      );

      Toast.show({
        type: 'success',
        text1: 'Payment Success',
      });

      setModalVisible(false);

      console.log('getAgentsPackages', res);
      onPressTabNavigation(navigation, 'AgentLandingScreen');

      console.log('User Data', res);
    } catch (exception) {
      Toast.show({
        type: 'error',
        text1: exception,
      });
      console.log('error', exception);
    } finally {
      setIsLoading(false);
    }
    // Implement your login logic here
  };

  const onPayAmount = item => {
    setIsPackLoading(true);
    setPackId(item?.id);
    setAmount(item?.subscription_fee);
    if (item?.subscription_fee === 0) {
      return zeroPaySubscription(item?.id);
    }

    setTimeout(() => {
      CashfreeAdsPaymentsAgentsRef.current?.startPayment();
      setIsPackLoading(false);
    }, 500);
  };

  const onRenewPackage = item => {
    setIsPackLoading(true);
    setPayType(9);
    setPackId(item?.id);
    setAmount(item?.subscription_fee);
    setTimeout(() => {
      CashfreeAdsPaymentsAgentsRef.current?.startPayment();
      setIsPackLoading(false);
    }, 500);
  };

  const onSuccessPayment = () => {
    setModalVisible(false);
    onPressTabNavigation(props.navigation, 'AgentLandingScreen');
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          padding: spacing(10),
        }}>
        <TouchableOpacity
          onPress={() => {
            props.navigation.goBack();
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>Agents Profile</Text>
      </View>
      <ScrollView>
        {isSubmitting && <Loader />}
        <View
          style={[
            {justifyContent: 'center', alignItems: 'center'},
            {...Utils.pb(100), ...Utils.px(10)},
          ]}>
          {console.log(' values.profileImage', values.profileImage)}
          <Avatar.Image
            size={120}
            source={
              values.profileImage?.uri
                ? {uri: values.profileImage?.uri}
                : require('../assets/icon_images/userProfile.png')
            }
            style={styles.avatar}
          />
          <Button
            mode="contained"
            icon="camera"
            onPress={() => handleImagePicker()}
            style={[
              styles.imagePickerButton,
              {...Utils.backgroundColor(colors.background)},
            ]}>
            Select Profile Image
          </Button>
          {errors.profileImage ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.profileImage}
            </TextBox>
          ) : null}

          {/* <TextInput
            label="Name"
            value={values.name}
            onChangeText={handleChange('name')}
            style={styles.input}
            mode="outlined"
          />
          {errors.name ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5),textAlign:'left'}}>
              {errors.name}
            </TextBox>
          ) : null}
          <TextInput
            label="Mobile"
            value={values.mobile}
            onChangeText={handleChange('mobile')}
            keyboardType="phone-pad"
            style={styles.input}
            mode="outlined"
            maxLength={10}
          />
          {errors.mobile ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5),textAlign:'left'}}>
              {errors.mobile}
            </TextBox>
          ) : null} */}
          <TextInput
            label="Email"
            value={values.email}
            onChangeText={handleChange('email')}
            keyboardType="email-address"
            style={styles.input}
            mode="outlined"
          />
          {errors.email ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.email}
            </TextBox>
          ) : null}
          <TextInput
            label="Address"
            value={values.address}
            onChangeText={handleChange('address')}
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={4}
          />
          {errors.address ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.address}
            </TextBox>
          ) : null}
          <Dropdown
            labelField={'name'}
            valueField={'id'}
            placeholder="Select State"
            data={statesList}
            value={values.state}
            onChange={item => {
              setFieldValue('city', {});
              setCityListData([]);
              setFieldValue('state', item);
              getCitiesList(item.id);
            }}
            style={{
              backgroundColor: colors.white,
              width: '100%',
              ...Utils.p(8),
              borderColor: colors.background,
              borderWidth: 1,
              ...Utils.mb(20),
              ...Utils.borderRadius(4),
            }}
            containerStyle={{
              width: '100%',
            }}
            placeholderStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            inputSearchStyle={{color: colors.background}}
            itemTextStyle={{color: colors.background}}
          />
          {errors.state ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.state}
            </TextBox>
          ) : null}
          <Dropdown
            labelField={'name'}
            valueField={'id'}
            placeholder="Select City"
            data={cityList}
            value={values.city}
            onChange={item => setFieldValue('city', item)}
            style={{
              backgroundColor: colors.white,
              width: '100%',
              ...Utils.p(8),
              borderColor: colors.background,
              borderWidth: 1,
              ...Utils.mb(20),
              ...Utils.borderRadius(4),
            }}
            containerStyle={{
              width: '100%',
            }}
            placeholderStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            inputSearchStyle={{color: colors.background}}
            itemTextStyle={{color: colors.background}}
          />
          {errors.city ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.city}
            </TextBox>
          ) : null}

          <Dropdown
            labelField={'label'}
            valueField={'value'}
            placeholder="Select experience"
            data={experienceList}
            value={values.experience}
            onChange={item => setFieldValue('experience', item)}
            style={{
              backgroundColor: colors.white,
              width: '100%',
              ...Utils.p(8),
              borderColor: colors.background,
              borderWidth: 1,
              ...Utils.mb(20),
              ...Utils.borderRadius(4),
            }}
            containerStyle={{
              width: '100%',
            }}
            itemTextStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            placeholderStyle={{color: colors.background}}
          />
          {errors.experience ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.experience}
            </TextBox>
          ) : null}

          <Dropdown
            labelField={'label'}
            valueField={'value'}
            placeholder="Select teamSize"
            data={teamSizesList}
            value={values.teamSize}
            onChange={item => setFieldValue('teamSize', item)}
            style={{
              backgroundColor: colors.white,
              width: '100%',
              ...Utils.p(8),
              borderColor: colors.background,
              borderWidth: 1,
              ...Utils.mb(20),
              ...Utils.borderRadius(4),
            }}
            containerStyle={{
              width: '100%',
            }}
            itemTextStyle={{color: colors.background}}
            selectedTextStyle={{color: colors.background}}
            placeholderStyle={{color: colors.background}}
          />
          {errors.teamSize ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.teamSize}
            </TextBox>
          ) : null}

          <TextInput
            label="Company"
            value={values.company}
            onChangeText={handleChange('company')}
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={4}
          />
          {errors.company ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.company}
            </TextBox>
          ) : null}

          <TextInput
            label="About Me"
            value={values.aboutMe}
            onChangeText={handleChange('aboutMe')}
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={4}
          />
          {errors.aboutMe ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.aboutMe}
            </TextBox>
          ) : null}
          <View style={styles.containerMain}>
            <Text style={styles.title}> Previous Projects/Organization</Text>
          </View>

          {values?.organisation &&
            values?.organisation.map((item, index) => (
              <View style={styles.containerMain}>
                <TextInput
                  mode="outlined"
                  style={[styles.input, {width: '70%'}]}
                  onChangeText={value => setOrganisationList(value, index)}
                  value={item}
                  placeholder="Enter Previous Organization"
                />
                {values.organisation.length === index + 1 ? (
                  <Pressable onPress={() => addOrganisation()}>
                    <MCIcon name="plus" size={30} color={colors.white} />
                  </Pressable>
                ) : null}
                {values.organisation.length > 1 ? (
                  <Pressable onPress={() => deleteOrganisationItem(index)}>
                    <MCIcon name="delete" size={30} color={colors.white} />
                  </Pressable>
                ) : null}
              </View>
            ))}
          {errors.organisation ? (
            <TextBox
              color={colors.red}
              fontSize={14}
              style={{...Utils.mb(5), textAlign: 'left'}}>
              {errors.organisation}
            </TextBox>
          ) : null}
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
            {isSubmitting ? (
              <ActivityIndicator
                size={'large'}
                color={colors.primary}></ActivityIndicator>
            ) : (
              <TouchableOpacity
                style={{
                  width: 'auto',
                  // borderRadius: 5,

                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                onPress={() => handleProfileSubmit()}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  {params?.from !== 'home' ? 'Next' : 'Update'}
                </TextBox>
              </TouchableOpacity>
            )}
          </LinearGradient>
        </View>
      </ScrollView>
      <SubscriptionPopup
        amount={amount}
        pay_type={payType}
        subscriptions={agentsPackagesList}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        onPressPackage={item =>
          item.status === 9 ? onRenewPackage(item) : onPayAmount(item)
        }
        isPackLoading={isPackLoading}
        setIsPackLoading={setIsPackLoading}
      />
      <RazorPayAgents
        ref={CashfreeAdsPaymentsAgentsRef}
        id={selectedAgents}
        categoryId={selectedCategory}
        name={profile?.name}
        mobile={profile?.mobile}
        transactionId={transactionId}
        amount={amount}
        mpin={profile?.mpin}
        pack_id={packId}
        payType={payType}
        onRequestClose={() => setModalVisible(false)}
        onSuccessPayment={() => onSuccessPayment()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 10,
  },
  avatar: {
    marginBottom: 20,
    backgroundColor: 'gray',
  },
  imagePickerButton: {
    marginBottom: 20,
    borderColor: colors.background3,
    borderWidth: 1,
    shadowColor: colors.black,
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.4,
    shadowRadius: 3,
  },
  input: {
    width: '100%',
    marginBottom: 20,
  },
  submitButton: {
    width: '100%',
    shadowColor: '#96939e',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 1,
    shadowRadius: 3,
  },
  containerMain: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Utils.my(10),
  },
  title: {
    fontSize: 16,
    // textAlign: 'center',
    fontWeight: '500',
    color: colors.white,
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,

    fontWeight: '600',
  },
});

export default AgentProfile;
