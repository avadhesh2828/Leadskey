import React, {useState, useEffect} from 'react';
import {TouchableOpacity, View, Text, StyleSheet, Image} from 'react-native';
import CustomTextInput from '../../../Components/CustomTextInput';
import RadioButtonGroups from '../../../Components/radioButtonGroups';
import DocumentPicker from 'react-native-document-picker';
import {colors, isIos, spacing} from '../../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import TextBox from '../../../Components/textBox';
import {useUserInfo} from '../../../contexts/userInfo';
import {
  getCityList,
  getLocationData,
  getStateList,
  updateProjectsLocation,
} from '../../../api/auth';
import {Dropdown} from 'react-native-element-dropdown';
import {ActivityIndicator} from 'react-native-paper';
import Loader from '../../../Components/loader';
export function PropertyLocationFlats(props) {
  const {
    selected,
    setSelected,
    updateProperties,
    projectId,
    setLoading,
    loading,
  } = props;

  const {onLogin, fcmToken, user} = useUserInfo();
  const mobile = user?.mobile;
  const mpin = user?.mpin;
  const [propertyLocation, setpropertyLocation] = useState({
    address: '',
    state: {},
    // stateId: '',
    city: {},
    // cityId: '',
    pincode: '',
    latitude: '',
    longitude: '',
    village: '',
  });

  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);

  const onChangeInput = (key, value) => {
    setpropertyLocation({...propertyLocation, [key]: value});
  };
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [document, setDocument] = useState(null);
  const [loadingProject, setLoadingProject] = useState(false);
  useEffect(() => {
    getStateDataList();
  }, []);

  const checkValidation = () => {
    const {address, state, city, pincode, latitude, longitude, village} =
      propertyLocation;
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

  function onPressNext() {
    const {address, state, city, pincode, latitude, longitude, village} =
      propertyLocation;
    const body = {
      mobile: mobile,
      mpin: mpin,
      property_id: projectId,
      address: address,
      // town_village:Vijayawadacircle,
      state_id: state?.value,
      city_id: city?.value,
      // land_mark:near Flyover circle,
      pin_code: pincode,
      lattitude: latitude,
      longitude: longitude,
      town_village: village,
    };
    if (checkValidation()) {
      setLoading(true);
      updateProjectsLocation(body)
        .then(data => {
          console.log('Projects Data  ', data);
          if (data.status) {
            setSelected(4);
            // setProjectId(data?.responseData);
            console.log('Projects Data  ', data);
            // props.navigation.navigate(selected, {
            //   projectId: data?.responseData?.property_id,
            // });
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }

  const getStateDataList = () => {
    setLoading(true);
    getStateList(mobile, mpin)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let tempState = [];

          data?.responseData?.States?.map((item, index) =>
            tempState.push({label: item?.name, value: item?.id}),
          );
          getData(tempState);
          setStateList(tempState);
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

  const getCityDataList = text => {
    onChangeInput('state', text);

    setLoading(true);
    getCityList(mobile, mpin, text?.value)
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

  const getData = async tempState => {
    setLoadingProject(true);
    getLocationData(mobile, mpin, projectId)
      .then(async data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let res = data?.responseData?.propety_location_details;
          let stateData = res?.state
            ? tempState.filter((item, index) => res?.state === item?.label)
            : '';
          let cityData = '';
          console.log('stateData  ', stateData);
          if (stateData) {
            setLoadingProject(true);
            getCityList(mobile, mpin, stateData[0]?.value)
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
                        (item, index) => res?.city === item?.label,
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
                );
                console.log('<<<<<<<<<<<<<<city ', cityData[0]);
                console.log('++++++++++++++++++Alldata', {
                  address: res?.address ? String(res?.address) : '',
                  state: stateData[0] ? stateData[0] : {},
                  city: cityData[0] ? cityData[0] : {},
                  pincode: res?.pincode ? String(res?.pincode) : '',
                  latitude: res?.lattitude ? String(res?.lattitude) : '',
                  longitude: res?.longitude ? String(res?.longitude) : '',
                  village: res?.town_village ? String(res?.town_village) : '',
                  // stateId: stateData[0]?.value ? String(stateData[0]?.value) : '',
                  // cityId: cityData[0]?.value ? String(cityData[0]?.value) : '',
                });
                setpropertyLocation({
                  address: res?.address ? String(res?.address) : '',
                  state: stateData[0] ? stateData[0] : {},
                  city: cityData[0] ? cityData[0] : {},
                  pincode: res?.pincode ? String(res?.pincode) : '',
                  latitude: res?.lattitude ? String(res?.lattitude) : '',
                  longitude: res?.longitude ? String(res?.longitude) : '',
                  village: res?.town_village ? String(res?.town_village) : '',
                });
              });
          }
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingProject(false);
      });
  };
  return loadingProject ? (
    <View style={{flex: 1, justifyContent: 'center'}}>
      <Loader large />
    </View>
  ) : (
    <View style={{width: '85%', marginHorizontal: 25, marginTop: 10}}>
      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property Location
      </Text>
      <View>
        {error && (
          <TextBox
            style={{
              fontSize: 16,
              margin: 15,
              color: '#f00',
              textAlign: 'center',
            }}>
            {errorMsg}
          </TextBox>
        )}
      </View>
      <CustomTextInput
        value={propertyLocation?.address}
        placeholder={'Address'}
        onChangeText={text => onChangeInput('address', text)}
      />

      <Dropdown
        style={styles.dropdown}
        containerStyle={{
          backgroundColor: colors.white,
        }}
        itemTextStyle={{color: colors.background}}
        activeColor={colors.background3}
        placeholderStyle={{color: colors.background}}
        selectedTextStyle={{color: colors.background}}
        inputSearchStyle={{color: colors.background}}
        iconStyle={styles.iconStyle}
        // search
        labelField="label"
        valueField="value"
        maxHeight={300}
        // title={'Select state'}
        placeholder={'Select State'}
        value={propertyLocation.state}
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
        itemTextStyle={{color: colors.background}}
        activeColor={colors.background3}
        placeholderStyle={{color: colors.background}}
        selectedTextStyle={{color: colors.background}}
        inputSearchStyle={{color: colors.background}}
        iconStyle={styles.iconStyle}
        // search

        labelField="label"
        valueField="value"
        maxHeight={300}
        // title={'Select state'}
        placeholder={'Select City'}
        value={propertyLocation.city}
        onChange={text => {
          console.log('text', text);
          onChangeInput('city', text);
        }}
        data={cityList}
      />

      <CustomTextInput
        value={propertyLocation?.village}
        placeholder={'Town Village'}
        onChangeText={text => onChangeInput('village', text)}
      />

      <CustomTextInput
        value={propertyLocation?.pincode}
        placeholder={'Pincode'}
        onChangeText={text => onChangeInput('pincode', text)}
        keyboardType={'phone-pad'}
        maxLength={6}
      />

      <CustomTextInput
        value={propertyLocation?.latitude}
        placeholder={'Google Maps Latitude'}
        onChangeText={text => onChangeInput('latitude', text)}
      />
      <CustomTextInput
        value={propertyLocation?.longitude}
        placeholder={'Google Maps Longitude'}
        onChangeText={text => onChangeInput('longitude', text)}
      />

      <View
        style={{
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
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
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() => setSelected(2)}>
            <TextBox style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
              Previous
            </TextBox>
          </TouchableOpacity>
        </LinearGradient>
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
                Next
              </TextBox>
            </TouchableOpacity>
          )}
        </LinearGradient>
      </View>
    </View>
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
});
