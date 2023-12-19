import React, {useState, useEffect} from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import {
  getAgentProfileDetails,
  getBankDetails,
  getCityList,
  getStateList,
  updateAuthAgentProfile,
  updateBankDetails,
} from '../api/auth';
import Loader from '../Components/loader';
import {useUserInfo} from '../contexts/userInfo';
import Toast from 'react-native-toast-message';
import TextBox from '../Components/textBox';
import {colors, isIos, spacing} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import CustomTextInput from '../Components/CustomTextInput';
import {Dropdown} from 'react-native-element-dropdown';
import {ScrollView} from 'react-native-gesture-handler';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ImageCropPicker from 'react-native-image-crop-picker';

export default function AgentProfile(props) {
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

  const {logout, user} = useUserInfo();
  const params = props.navigation.state.params;
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [agentProfileDetails, setAgentProfileDetails] = useState({
    name: '',
    mobile: '',
    email: '',
    state: {},
    // stateId: '',
    city: {},
    // cityId: '',
    address: '',
    experience: '',
    company: '',
    teamSize: '',
    aboutMe: '',
  });

  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [organisation, setOrganisation] = useState(['']);
  const [profilePicture, setProfilePicture] = useState(null);

  useEffect(() => {
    getStateDataList();
  }, []);

  const checkValidation = () => {
    const {email, state, city, address, experience} = propertyLocation;
    if (!address) {
      setError(true);
      setErrorMsg('Please enter address');
      return false;
    }
    if (!state) {
      setError(true);
      setErrorMsg('Please select state');
      return false;
    }
    if (!city) {
      setError(true);
      setErrorMsg('Please select city');
      return false;
    }
    if (!pincode) {
      setError(true);
      setErrorMsg('Please enter pincode');
      return false;
    }
    console.log('pincode.split.length <5', pincode.split(''));
    if (pincode.split('').length < 6) {
      setError(true);
      setErrorMsg(' Pincode enter correct pincode');
      return false;
    }
    console.log("pincode.match('^[0-9]*$')", pincode);
    if (isNaN(Number(pincode))) {
      setError(true);
      setErrorMsg('Pincode accepts only number');
      return false;
    }

    if (!village) {
      setError(true);
      setErrorMsg('Please enter village');
      return false;
    }

    // if(!latitude){
    //   setError(true)
    //   setErrorMsg("Please enter latitude")
    //   return false
    // }

    // if(!longitude){
    //   setError(true)
    //   setErrorMsg("Please enter longitude")
    //   return false
    // }

    setError(false);
    return true;
  };

  async function onPressNext() {
    const {
      email,
      state,
      city,
      address,
      experience,
      company,
      teamSize,
      aboutMe,
    } = agentProfileDetails;

    // let previousCompanies = '';

    // const tempCompanies = await organisation.map(item =>
    //   previousCompanies.concat(item),
    // );
    console.log(
      'previousCompanies',
      organisation,
      organisation.toString(),
      profilePicture,
    );
    const imageData = new FormData();
    imageData.append('photo', {
      uri: profilePicture?.path,
      // name: profilePicture?.modificationDate,
      name: profilePicture?.modificationDate + '.jpg' || profilePicture?.name,
      type: profilePicture?.mime || profilePicture?.type,
    });
    const body = {
      mobile: phone,
      mpin: mpin,
      email: email,
      state_id: state?.value,
      city_id: city?.value,
      address: address,
      experience: experience,
      previous_companies: organisation.toString(),
      company_name: company,
      team_size: teamSize,
      about_me: aboutMe,
    };
    console.log('body, imageData', body, imageData);
    // if (checkValidation()) {
    setLoading(true);
    updateAuthAgentProfile(body, imageData)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          // setProjectId(data?.responseData);
          console.log('Projects Data  ', data);
          if (params?.from !== 'home') {
            props.navigation.navigate('AgentBankDetails');
          }
          Toast.show({
            type: 'success',
            text1: 'Profile Details save successfully ',
          });
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
    // }
  }

  const getStateDataList = () => {
    setLoading(true);
    getStateList(phone, mpin)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let tempState = [];

          data?.responseData?.States?.map((item, index) =>
            tempState.push({label: item?.name, value: item?.id}),
          );

          setStateList(tempState);
          getData(tempState);
          console.log('Projects Data  ', data, tempState);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getData = async tempState => {
    setLoading(true);
    getAgentProfileDetails(phone, mpin)
      .then(async data => {
        console.log('Projects Data<<<<<<', data, tempState);
        if (data.status) {
          let res = data?.responseData;
          let stateData = res?.state
            ? tempState.filter((item, index) => res?.state === item?.value)
            : '';
          let cityData = '';
          console.log('stateData  ', stateData);
          if (stateData) {
            setLoading(true);
            getCityList(phone, mpin, stateData[0]?.value)
              .then(data => {
                console.log('Projects Data  ', data);
                if (data.status) {
                  let tempCity = [];

                  data?.responseData?.Cities?.map((item, index) =>
                    tempCity.push({label: item?.name, value: item?.id}),
                  );
                  setCityList(tempCity);

                  cityData = res?.city
                    ? tempCity.filter(
                        (item, index) => res?.city === item?.value,
                      )
                    : '';
                  // onChangeInput('city', cityData[0]?.lable ? String(cityData[0]?.label) : '')
                  // onChangeInput('cityId', cityData[0]?.value ? String(cityData[0]?.value) : '')
                }
              })
              .catch(er => {
                console.log(er);
              })
              .finally(() => {
                console.log(
                  '<<<<<<<<<<<<<<state ',
                  stateData[0],
                  stateData[0]?.lable ? String(stateData[0]?.lable) : '',
                  res?.previous_companies?.length > 0,
                );
                let organisationList = [''];
                if (res?.previous_companies?.length > 0) {
                  organisationList = res?.previous_companies?.split(',');
                } else {
                  organisationList = [''];
                }
                console.log('organisationList', organisationList);

                console.log(
                  '++++++++++++++++++Alldata',
                  {
                    address: res?.address ? String(res?.address) : '',
                    state: stateData[0] ? stateData[0] : {},
                    city: cityData[0] ? cityData[0] : {},
                    email: res?.email ? String(res?.email) : '',
                    experience: res?.experience ? String(res?.experience) : '',
                  },
                  'https://myleadskey.com/public/authagentPhotos/' +
                    res?.auth_agent_photo,
                );
                setOrganisation(organisationList);
                setAgentProfileDetails({
                  address: res?.address ? String(res?.address) : '',
                  state: stateData[0] ? stateData[0] : {},
                  city: cityData[0] ? cityData[0] : {},
                  email: res?.email ? String(res?.email) : '',
                  experience: res?.experience ? String(res?.experience) : '',
                  company: res?.company_name ? String(res?.company_name) : '',
                  aboutMe: res?.about_me ? String(res?.about_me) : '',
                  teamSize: res?.team_size ? String(res?.team_size) : '',
                });
                setProfilePicture({
                  name: res?.auth_agent_photo,
                  path:
                    'https://myleadskey.com/public/authagentPhotos/' +
                    res?.auth_agent_photo,
                  type: 'image/jpeg',
                });
              });
          }
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getCityDataList = text => {
    onChangeInput('state', text);

    setLoading(true);
    getCityList(phone, mpin, text?.value)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let tempState = [];

          data?.responseData?.Cities?.map((item, index) =>
            tempState.push({label: item?.name, value: item?.id}),
          );
          setCityList(tempState);

          console.log('Projects Data  ', data, tempState);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const onChangeInput = (key, value) => {
    setAgentProfileDetails({...agentProfileDetails, [key]: value});
  };

  const addOrganisation = () => {
    let tempPropertyDetails = [...organisation];

    tempPropertyDetails.push('');
    setOrganisation(tempPropertyDetails);
  };

  const deleteOrganisationItem = value => {
    let tempPropertyDetails = [...organisation];
    const tempFilterObj = tempPropertyDetails.filter(
      (item, index) => value !== index,
    );
    console.log('tempFilterObj', tempFilterObj);

    setOrganisation(tempFilterObj);
  };

  const setOrganisationList = (value, index) => {
    let tempObj = [...organisation];

    tempObj[index] = value;

    setOrganisation(tempObj);
  };

  const pickSingle = () => {
    ImageCropPicker.openPicker({
      width: 500,
      height: 500,
      // cropping: true,
      // cropperCircleOverlay: true,
      sortOrder: 'none',
      compressImageMaxWidth: 1000,
      compressImageMaxHeight: 1000,
      compressImageQuality: 1,
      compressVideoPreset: 'MediumQuality',
      includeExif: true,
      cropperStatusBarColor: 'white',
      cropperToolbarColor: 'white',
      cropperActiveWidgetColor: 'white',
      cropperToolbarWidgetColor: '#3498DB',
    })
      .then(image => {
        console.log('received image', image);

        setProfilePicture(image);
      })
      .catch(e => {
        console.log(e);
        // Alert.alert(e.message ? e.message : e);
      });
  };

  return (
    <>
      {loading ? (
        <View
          style={{
            flex: 1,
            width: '100%',
            justifyContent: 'center',
            backgroundColor: colors.background,
          }}>
          <Loader large />
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            width: '100%',
            paddingHorizontal: 10,
            paddingTop: 20,
            backgroundColor: colors.background,
          }}>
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
            {/* <KeyboardAvoidingView
            style={{
              flex: 1,
              alignItems: 'center',
              padding: 10,
              justifyContent: 'space-around',
            }}> */}
            {/* <CustomTextInput
              value={agentProfileDetails?.name}
              placeholder={'Name'}
              // onChangeText={text => setAadhar(text)}
            /> */}
            {/* <CustomTextInput
              value={agentProfileDetails?.mobile}
              placeholder={'Contact Number'}
              // onChangeText={text => setPAN(text)}
            /> */}

            <View
              style={{
                // flexDirection: 'row',
                marginVertical: 20,
                alignItems: 'center',
              }}>
              <View
                // onPress={() => pickSingle()}
                style={{
                  // paddingHorizontal: 20,

                  backgroundColor: colors.background,
                  borderWidth: 1,
                  borderRadius: spacing(100),
                  borderColor: 'skyblue',

                  // borderStyle: 'dashed',
                  color: colors.white,
                  // paddingVertical: 10,
                  marginVertical: spacing(10),
                  marginHorizontal: spacing(5),
                  width: spacing(120),
                  height: spacing(120),
                }}>
                <Image
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: spacing(100),
                  }}
                  source={
                    profilePicture
                      ? {
                          uri: profilePicture?.path,
                        }
                      : require('../assets/icon_images/userProfile.png')
                  }
                />
              </View>
              <TouchableOpacity
                style={{flex: 1}}
                onPress={() => {
                  pickSingle();
                }}>
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    borderRadius: 15,
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingHorizontal: spacing(15),
                    paddingVertical: spacing(10),
                  }}>
                  <Text style={{color: '#fff', fontSize: 12}}>UPLOAD</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <CustomTextInput
              value={agentProfileDetails?.email}
              placeholder={'Email'}
              onChangeText={text => onChangeInput('email', text)}
            />

            <Dropdown
              style={styles.dropdown}
              containerStyle={{
                backgroundColor: colors.white,
              }}
              itemTextStyle={{color: colors.background3}}
              activeColor={colors.background3}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              // search
              labelField="label"
              valueField="value"
              maxHeight={300}
              // title={'Select state'}
              placeholder={'Select State'}
              value={agentProfileDetails.state}
              onChange={text => {
                console.log('text', text);
                getCityDataList(text);
              }}
              data={stateList}
            />

            <Dropdown
              style={styles.dropdown}
              containerStyle={{
                backgroundColor: colors.white,
              }}
              itemTextStyle={{color: colors.background3}}
              activeColor={colors.background3}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              // search

              labelField="label"
              valueField="value"
              maxHeight={300}
              // title={'Select state'}
              placeholder={'Select City'}
              value={agentProfileDetails.city}
              onChange={text => {
                console.log('text', text);
                onChangeInput('city', text);
              }}
              data={cityList}
            />

            <CustomTextInput
              value={agentProfileDetails?.address}
              placeholder={'Address'}
              onChangeText={text => onChangeInput('address', text)}
            />

            <Dropdown
              style={styles.dropdown}
              containerStyle={{
                backgroundColor: colors.white,
              }}
              itemTextStyle={{color: colors.background3}}
              activeColor={colors.background3}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              // search

              labelField="label"
              valueField="value"
              maxHeight={300}
              // title={'Select state'}
              placeholder={'Select Experience'}
              value={agentProfileDetails.experience}
              onChange={text => {
                console.log('text', text);
                onChangeInput('experience', text?.value);
              }}
              data={experienceList}
            />

            <CustomTextInput
              value={agentProfileDetails?.company}
              placeholder={'Company Name'}
              onChangeText={text => onChangeInput('company', text)}
            />
            <Dropdown
              style={styles.dropdown}
              containerStyle={{
                backgroundColor: colors.white,
              }}
              itemTextStyle={{color: colors.background3}}
              activeColor={colors.background3}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              // search

              labelField="label"
              valueField="value"
              maxHeight={300}
              // title={'Select state'}
              placeholder={'Select Team Size'}
              value={agentProfileDetails?.teamSize}
              onChange={text => {
                console.log('text', text);
                onChangeInput('teamSize', text?.value);
              }}
              data={teamSizesList}
            />

            <TextInput
              multiline={true}
              numberOfLines={3}
              value={agentProfileDetails?.aboutMe}
              placeholder={'About Me'}
              onChangeText={text => onChangeInput('aboutMe', text)}
              style={{
                paddingHorizontal: 20,
                borderRadius: 10,
                backgroundColor: colors.background3,
                borderWidth: 1,
                fontSize: 16,
                borderColor: colors.background3,
                textAlign: 'left',
                color: colors.white,
                paddingVertical: 10,
                margin: 10,
                width: '95%',
                height: '10%',
              }}
              placeholderTextColor={'white'}
            />
            <View style={{width: '100%', marginTop: 10}}>
              <Text
                style={{
                  fontSize: 20,
                  color: colors.white,
                  fontWeight: '500',
                  marginHorizontal: 20,
                }}>
                Previous Projects/Organization
              </Text>
              {organisation &&
                organisation.length > 0 &&
                organisation?.map((item, index) => (
                  <View
                    style={{
                      flexDirection: 'row',
                      marginHorizontal: spacing(5),
                    }}>
                    <View style={{width: '75%'}}>
                      <CustomTextInput
                        value={organisation[index]}
                        onChangeText={text => setOrganisationList(text, index)}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        width: '70%',
                      }}>
                      {organisation.length > 1 ? (
                        <TouchableOpacity
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                            alignContent: 'flex-end',
                            // backgroundColor: colors.primary,
                          }}
                          onPress={value => deleteOrganisationItem(index)}>
                          <Image
                            style={{
                              width: spacing(30),
                              height: spacing(30),
                              marginHorizontal: 10,
                              // borderRadius: 25,
                              tintColor: colors.white,
                            }}
                            resizeMode="contain"
                            source={require('../assets/icon_images/delete.png')}
                          />
                        </TouchableOpacity>
                      ) : null}
                      {organisation.length === index + 1 ? (
                        <TouchableOpacity
                          style={{alignSelf: 'center'}}
                          onPress={() => addOrganisation()}>
                          <Text
                            style={{
                              fontSize: 30,
                              color: colors.white,
                              fontWeight: '500',
                              textAlign: 'center',
                            }}>
                            +
                          </Text>
                        </TouchableOpacity>
                      ) : null}
                    </View>
                  </View>
                ))}
            </View>
            <View
              style={{
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
                marginBottom: spacing(50),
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
                {loading ? (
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
                    onPress={() => onPressNext()}>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      {params?.from !== 'home' ? 'Next' : 'Update'}
                    </TextBox>
                  </TouchableOpacity>
                )}
              </LinearGradient>
            </View>
          </ScrollView>
          {/* </KeyboardAvoidingView> */}
        </View>
      )}
    </>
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
  realstateText: {
    fontSize: 18,
    color: colors.white,

    fontWeight: '600',
    textAlign: 'center',
    marginLeft: spacing(10),
    marginTop: spacing(3),
  },
});
