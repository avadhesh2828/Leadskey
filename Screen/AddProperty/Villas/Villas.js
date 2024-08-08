import React, {useEffect, useState} from 'react';
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import {processLogin} from '../../../Services/RequestService';
import {useUserInfo} from '../../../contexts/userInfo';
// import { ActivityIndicator } from "react-native-paper";
import TextBox from '../../../Components/textBox';
import {colors, isIos, spacing} from '../../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import CustomTextInput from '../../../Components/CustomTextInput';
import RadioButtonGroup from '../../../Components/radioButtonGroups';
import {Button} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import {AddImage} from '../../../Components/AddImage';
import {NavigationActions, StackActions} from 'react-navigation';
import {LinkShareButton} from '../../../Components/LinkShareButton';

import DatePicker from 'react-native-date-picker';
import {dateFormatDDMMYYYY, dateFormatYYYYMMDD} from '../../../util/DateFormat';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CheckboxGroups from '../../../Components/checkboxGroups';
import HeaderProperty from '../../../Components/HeaderProperty';
import RadioButtonGroups from '../../../Components/radioButtonGroups';
import {TextArea} from '../../../Components/TextArea';
import {
  deleteHighlights,
  deleteVillas,
  getAllPropertyDetailsData,
  getAmenitiesData,
  getAmenitiesList,
  getCityList,
  getLocationData,
  getMediaData,
  getPropertyDetailsData,
  getStateList,
  updateProjectsAmenities,
  updateProjectsDetails,
  updateProjectsLocation,
  updateProjectsMedia,
} from '../../../api/auth';
import Loader from '../../../Components/loader';
import {Dropdown} from 'react-native-element-dropdown';
import moment from 'moment';
import PopupView from '../../../Components/popup';

const options = [
  {title: 'Ready to occupy', value: 'Ready to occupy'},
  {title: 'Handovered in', value: 'Handovered in'},
];

const optionsAmenities = [
  {title: 'Swimming Pool', value: 1, selected: false},
  {title: 'Park', value: 2, selected: false},
  {title: 'Indoor Games', value: 3, selected: true},
  {title: 'Gym', value: 4, selected: false},
  {title: 'CCTV', value: 5, selected: true},
  {title: 'Window Covering', value: 6, selected: true},
  {title: 'Car Parking', value: 7, selected: false},
  {title: 'Electricity', value: 8, selected: false},
];

export default function Villas(props) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const {onLogin, fcmToken, user} = useUserInfo();
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selected, setSelected] = useState(1);

  const projectId = props?.navigation?.state?.params?.projectId;
  const [propertyData, setPropertyData] = useState();

  const phone = user?.mobile;
  const mpin = user?.mpin;

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    setLoading(true);
    getAllPropertyDetailsData(phone, mpin, projectId)
      .then(async data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let res = data?.responseData;
          setPropertyData(res);
          onSelectTab(res);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const onSelectTab = data => {
    // let filterData = data?.property_type.filter(
    //   (item, index) => !item.bhk || !item.area || !item.qty || !item.price,
    // );
    // console.log('filterData', filterData);
    if (!data?.property_type.length > 0) {
      setSelected(1);
      return false;
    } else if (!data?.amenities?.length > 0) {
      setSelected(2);
      return false;
    } else if (!data?.property_main?.pincode) {
      setSelected(3);
      return false;
    } else if (!data?.property_main?.image1) {
      setSelected(4);
      return false;
    } else {
      setSelected(1);
      return false;
    }
  };

  function updateProperties() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'MyProperties'})],
      }),
    );
  }
  return (
    <ScrollView
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: colors.background,
        marginTop: -30,
      }}>
      <HeaderProperty {...props} title="My Property" isHome={true} />
      {loading && <Loader />}
      <KeyboardAvoidingView
        style={{
          // alignItems: 'center',
          flex: 1,
          paddingVe: 10,
          justifyContent: 'space-around',
          marginTop: isIos ? 40 : 20,
        }}>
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

        {selected === 1 ? (
          <PropertyDetailsVillas
            setSelected={value => setSelected(value)}
            setLoading={value => setLoading(value)}
            loading={loading}
            selected={selected}
            projectId={projectId}
          />
        ) : selected === 2 ? (
          <PropertyAmenitiesVillas
            setSelected={value => setSelected(value)}
            setLoading={value => setLoading(value)}
            loading={loading}
            selected={selected}
            projectId={projectId}
          />
        ) : selected === 3 ? (
          <PropertyLocationVillas
            setSelected={value => setSelected(value)}
            setLoading={value => setLoading(value)}
            loading={loading}
            selected={selected}
            projectId={projectId}
          />
        ) : selected === 4 ? (
          <PropertyMediaVillas
            setSelected={value => setSelected(value)}
            setLoading={value => setLoading(value)}
            loading={loading}
            updateProperties={() => updateProperties()}
            selected={selected}
            projectId={projectId}
          />
        ) : (
          <PropertyDetailsVillas
            setSelected={value => setSelected(value)}
            setLoading={value => setLoading(value)}
            loading={loading}
            selected={selected}
            projectId={projectId}
          />
        )}
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

export function PropertyDetailsVillas(props) {
  const {selected, setSelected, projectId, loading, setLoading} = props;

  const [reraId, setReraId] = useState('');

  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedRadio, setSelectedRadio] = useState(options[0].value);
  const [loadingProject, setLoadingProject] = useState(false);
  const [dateConst, setDateConst] = useState(new Date());
  const {user} = useUserInfo();

  const [propertyDetails, setPropertyDetails] = useState([
    {
      bhk: '',
      area: '',
      qty: '',
      price: '',
    },
  ]);

  const phone = user?.mobile;
  const mpin = user?.mpin;

  const addProperties = () => {
    let tempPropertyDetails = [...propertyDetails];
    const tempObj = {
      bhk: '',
      area: '',
      qty: '',
      price: '',
    };
    console.log();
    tempPropertyDetails.push(tempObj);
    setPropertyDetails(tempPropertyDetails);
  };

  const deleteProperties = value => {
    let tempPropertyDetails = [...propertyDetails];
    const tempFilterObj = tempPropertyDetails.filter(
      (item, index) => value !== index,
    );
    console.log('tempFilterObj', tempFilterObj);

    setPropertyDetails(tempFilterObj);
  };

  useEffect(() => {
    console.log('new Date()', new Date());
    getData();
  }, []);

  const onChangeInput = (index, key, value) => {
    let tempObj = [...propertyDetails];
    console.log('Before ', tempObj);
    tempObj[index][key] = value;
    console.log('after ', tempObj);
    setPropertyDetails(tempObj);
  };

  const getFileName = uri => {
    const arr = uri.split('/');
    return arr[arr.length - 1];
  };

  const checkValidation = () => {
    let filterData = propertyDetails.filter(
      (item, index) => !item.bhk || !item.area || !item.qty || !item.price,
    );
    console.log('filterData', filterData);
    if (filterData.length > 0) {
      setError(true);
      setErrorMsg('Please enter  all property  details ');
      return false;
    }
    // if(!reraId){
    //   setError(true)
    //   setErrorMsg("Please enter rera id")
    //   return false
    // }

    if (selectedRadio === 'Handovered in' && !dateConst) {
      setError(true);
      setErrorMsg('Please select date of possession');
      return false;
    }
    setError(false);
    return true;
  };

  function onPressNext() {
    console.log('selected', selected);

    const body = {
      mobile: phone,
      mpin: mpin,
      property_id: projectId,
      possession:
        selectedRadio === 'Ready to occupy' ? 'ready to occupy' : dateConst,
      rera_id: reraId,
      property_type: 'Villas',
      villas: propertyDetails,
    };
    if (checkValidation()) {
      setLoading(true);
      deleteVillas(phone, mpin, projectId)
        .then(res => {
          if (res.status) {
            updateProjectsDetails(body)
              .then(data => {
                console.log('Projects Data  ', data);
                if (data.status) {
                  setSelected(2);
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
        })
        .catch(er => {
          setError(true);
          setErrorMsg('Something went wrong  ....');
          console.log(er);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }

  const getData = async () => {
    setLoadingProject(true);
    getPropertyDetailsData(phone, mpin, projectId)
      .then(async data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let res = data?.responseData;
          setReraId(
            res?.propety_details?.rera_id ? res?.propety_details?.rera_id : '',
          );
          setSelectedRadio(
            res?.propety_details?.property_possession === 'ready to occupy'
              ? options[0].value
              : options[1]?.value,
          );
          setDateConst(
            res?.propety_details?.property_possession === 'ready to occupy'
              ? new Date()
              : res?.propety_details?.property_possession
              ? moment(res?.propety_details?.property_possession)?._d
              : new Date(),
          );
          console.log(
            'moment(res?.propety_details?.property_possession)?._d ',
            moment(res?.propety_details?.property_possession)._d,
          );

          let tempData = [];
          if (res?.villas?.length > 0) {
            await res?.villas?.map((item, index) => {
              tempData.push({
                bhk: String(item?.bhk),
                area: String(item?.area),
                qty: String(item?.qty),
                price: String(item?.price),
              });
            });
          } else {
            tempData.push({
              bhk: '',
              area: '',
              qty: '',
              price: '',
            });
          }
          console.log('tempData  ', tempData);
          setPropertyDetails(tempData);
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
    <View style={{width: '85%', marginHorizontal: 25}}>
      {console.log('propertyDetails', propertyDetails, dateConst)}
      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property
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
      {propertyDetails &&
        propertyDetails.map((item, index) => (
          <View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '80%',
              }}>
              <Text style={styles.inpuTitle} numberOfLines={2}>
                {index + 1 + '. '}Property Details
              </Text>
              {propertyDetails?.length <= 1 ? null : (
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'flex-end',
                    alignContent: 'flex-end',
                    // backgroundColor: colors.primary,
                  }}
                  onPress={value => deleteProperties(index)}>
                  <Image
                    style={{
                      width: spacing(30),
                      height: spacing(30),
                      marginHorizontal: 10,
                      // borderRadius: 25,
                      tintColor: colors.white,
                    }}
                    resizeMode="contain"
                    source={require('../../../assets/icon_images/delete.png')}
                  />
                </TouchableOpacity>
              )}
            </View>
            <CustomTextInput
              value={item?.bhk}
              placeholder={'Bedrooms'}
              onChangeText={text => onChangeInput(index, 'bhk', text)}
            />

            <CustomTextInput
              value={item?.area}
              placeholder={'Area Sqft'}
              onChangeText={text => onChangeInput(index, 'area', text)}
            />

            <CustomTextInput
              value={item?.qty}
              placeholder={'No. of Flats'}
              onChangeText={text => onChangeInput(index, 'qty', text)}
            />
            <CustomTextInput
              value={item?.price}
              placeholder={'Price(Sqft)'}
              onChangeText={text => onChangeInput(index, 'price', text)}
            />
          </View>
        ))}

      <TouchableOpacity
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          alignContent: 'flex-end',
          // backgroundColor: colors.primary,
        }}
        onPress={value => addProperties(value)}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            marginTop: 30,
            borderRadius: 20,

            alignContent: 'center',
            justifyContent: 'center',
            marginHorizontal: 10,
            marginVertical: 5,
            paddingHorizontal: spacing(15),
          }}>
          <Text
            style={[
              styles.inpuTitle,
              {
                fontSize: 14,
              },
            ]}
            numberOfLines={2}>
            Add More
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      <RadioButtonGroups
        title={'Possession'}
        selected={selectedRadio}
        setSelected={setSelectedRadio}
        options={options}
      />

      {selectedRadio === 'Handovered in' ? (
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: 10,
            paddingHorizontal: 10,
            // paddingVertical: 5,
          }}
          onPress={() => setOpen(true)}>
          <View style={{marginRight: -30, zIndex: 10, marginTop: -10}}>
            <Ionicons name="calendar-outline" color="white" size={20} />
          </View>
          <Text
            style={{
              paddingHorizontal: 20,
              borderRadius: 10,
              backgroundColor: colors.background3,
              borderWidth: 1,
              fontSize: 16,
              borderColor: colors.background3,
              textAlign: 'left',
              color: colors.white,
              paddingHorizontal: 5,
              paddingLeft: 40,
              marginTop: spacing(10),
              marginBottom: spacing(15),
              paddingVertical: 15,
              // width: '100%',
              flex: 1,
            }}>
            {' '}
            {moment(dateConst).format('MMMM-YYYY')}
          </Text>
          <DatePicker
            modal
            mode="date"
            open={open}
            // minimumDate={new Date()}
            date={dateConst}
            onConfirm={date => {
              setOpen(false);
              setDateConst(date);
              console.log('date', date, typeof date, dateConst);
            }}
            onCancel={() => {
              setOpen(false);
            }}
          />
        </TouchableOpacity>
      ) : null}

      <CustomTextInput
        value={reraId}
        placeholder={'Rera ID'}
        onChangeText={text => setReraId(text)}
      />

      <View
        style={{
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: 10,
        }}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            marginTop: 30,
            borderRadius: 20,
            width: '50%',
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
            onPress={() => onPressNext()}>
            <TextBox style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
              Next
            </TextBox>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </View>
  );
}

export function PropertyLocationVillas(props) {
  const {
    selected,
    setSelected,
    updateProperties,
    projectId,
    loading,
    setLoading,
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
        itemTextStyle={{color: colors.background3}}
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
        itemTextStyle={{color: colors.background3}}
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
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() => onPressNext()}>
            <TextBox style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
              Next
            </TextBox>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </View>
  );
}

export function PropertyMediaVillas(props) {
  const {
    selected,
    setSelected,
    updateProperties,
    projectId,
    loading,
    setLoading,
  } = props;
  const {onLogin, fcmToken, user} = useUserInfo();
  const mobile = user?.mobile;
  const mpin = user?.mpin;
  const [document, setDocument] = useState(null);
  const [uploadMediaList, setUploadMediaList] = useState([
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
    {
      uri: '',
      name: '',
      type: '',
    },
  ]);
  const [brochure, setBrochure] = useState(null);
  const [layout, setLayout] = useState(null);
  const [media, setMedia] = useState({
    website: '',
    youtube: '',
    socialMedia: '',
  });
  const [loadingProject, setLoadingProject] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [uploadPopup, setUploadPopup] = useState(false);

  useEffect(() => {
    getData();
  }, []);

  const onChangeInput = (key, value) => {
    setMedia({...media, [key]: value});
  };

  const onUpload = async index => {
    try {
      const file = await DocumentPicker.pick({
        type: [DocumentPicker.types.images],
        copyTo: 'documentDirectory',
      });
      console.log('file', file, file[0]?.size / 1000);
      if (file[0]?.size / 1000 <= 1000) {
        let temp = {
          uri: file[0].fileCopyUri,
          name: file[0].name,
          type: file[0].type,
        };
        // let formData = new FormData();

        // formData.append(temp);
        console.log('file', temp);
        let tempList = [...uploadMediaList];
        tempList[index] = temp;
        setUploadMediaList(tempList);
      } else {
        setUploadPopup(true);
      }
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        // The user canceled the document picker.
      } else {
        throw error;
      }
    }
  };

  const checkValidation = filterData => {
    const {website, youtube, socialMedia} = media;
    if (uploadMediaList.length <= 0) {
      setError(true);
      setErrorMsg('Please upload atleast one images');
      return false;
    }

    // if (!website) {
    //   setError(true);
    //   setErrorMsg('Please enter website link');
    //   return false;
    // }
    // if (!socialMedia) {
    //   setError(true);
    //   setErrorMsg('Please enter social media link');
    //   return false;
    // }
    // if (!youtube) {
    //   setError(true);
    //   setErrorMsg('Please enter youtube link');
    //   return false;
    // }
    // if (!brochure) {
    //   setError(true);
    //   setErrorMsg('Please upload brochure');
    //   return false;
    // }
    // if (!layout) {
    //   setError(true);
    //   setErrorMsg('Please upload layout');
    //   return false;
    // }
    setError(false);
    return true;
  };

  function onPressNext() {
    setLoadingProject(true);
    const {website, youtube, socialMedia} = media;
    const imageData = new FormData();
    brochure && imageData.append('brochure', brochure);
    layout && imageData.append('layout', layout);

    let tempData =
      uploadMediaList.length > 0 &&
      uploadMediaList.map((item, index) => {
        item?.uri ? imageData.append(`image${index + 1}`, item) : null;
      });
    console.log('imageData', imageData, tempData);
    const body = {
      mobile: mobile,
      mpin: mpin,
      property_id: projectId,
      website: website,
      youtube_link: youtube,
      social_media_link: socialMedia,
    };
    if (checkValidation()) {
      setLoading(true);
      updateProjectsMedia(body, imageData?._parts?.length > 0 ? imageData : '')
        .then(data => {
          console.log('Projects Data  ', data);
          if (data.status) {
            updateProperties();
            // setProjectId(data?.responseData);
            console.log('Projects Data  ', data);
            // props.navigation.navigate(selected, {
            //   projectId: data?.responseData?.property_id,
            // });
          }
        })
        .catch(er => {
          setError(true);
          setErrorMsg('Something went wrong  ....');
          console.log(er);
        })
        .finally(() => {
          setLoading(false);
          setLoadingProject(false);
        });
    }
  }

  const getData = async () => {
    setLoadingProject(true);
    getMediaData(mobile, mpin, projectId)
      .then(async data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let res = data?.responseData?.propety_media_details;

          let temp = [
            {
              id: 1,
              uri: res?.image1
                ? 'https://myleadskey.com/public/image1/' + res?.image1
                : '',
              name: res?.image1 ? res?.image1 : '',
              type: res?.image1 ? 'image/png' : '',
            },
            {
              id: 2,
              uri: res?.image2
                ? 'https://myleadskey.com/public/image2/' + res?.image2
                : '',
              name: res?.image2 ? res?.image2 : '',
              type: res?.image2 ? 'image/png' : '',
            },

            {
              id: 3,
              uri: res?.image3
                ? 'https://myleadskey.com/public/image3/' + res?.image3
                : '',
              name: res?.image3 ? res?.image3 : '',
              type: res?.image3 ? 'image/png' : '',
            },
            {
              id: 4,
              uri: res?.image4
                ? 'https://myleadskey.com/public/image4/' + res?.image4
                : '',
              name: res?.image4 ? res?.image4 : '',
              type: res?.image4 ? 'image/png' : '',
            },
            {
              id: 5,
              uri: res?.image5
                ? 'https://myleadskey.com/public/image5/' + res?.image5
                : '',
              name: res?.image5 ? res?.image5 : '',
              type: res?.image5 ? 'image/png' : '',
            },
            {
              uri: res?.image6
                ? 'https://myleadskey.com/public/image6/' + res?.image6
                : '',
              name: res?.image6 ? res?.image6 : '',
              type: res?.image6 ? 'image/png' : '',
            },
          ];

          setUploadMediaList(temp);
          setBrochure(
            res?.brochure
              ? {
                  uri:
                    'https://myleadskey.com/public/brochures/' + res?.brochure,
                  name: res?.brochure,
                  type: 'image/png',
                }
              : null,
          );
          setLayout(
            res?.layout
              ? {
                  uri: 'https://myleadskey.com/public/layouts/' + res?.layout,
                  name: res?.layout,
                  type: 'image/png',
                }
              : null,
          );
          setMedia({
            website: res?.website ? String(res?.website) : '',
            youtube: res?.youtube_link ? String(res?.youtube_link) : '',
            socialMedia: res?.social_media_link
              ? String(res?.social_media_link)
              : '',
          });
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
        Property Media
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
      <Text style={[styles.inpuTitle, {fontSize: 16}]} numberOfLines={2}>
        Add Images
      </Text>
      {/* <AddImage onPress={() => onUpload()} /> */}
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          flex: 1,
          justifyContent: 'flex-start',
          alignItems: 'center',
          // marginLeft: spacing(10),
        }}>
        {uploadMediaList &&
          uploadMediaList.length > 0 &&
          uploadMediaList.map((item, index) =>
            item?.uri ? (
              <TouchableOpacity
                onPress={() => onUpload(index)}
                style={{
                  // paddingHorizontal: 20,

                  backgroundColor: colors.background,
                  borderWidth: 1,

                  borderColor: 'skyblue',
                  // borderStyle: 'dashed',
                  color: colors.white,
                  // paddingVertical: 10,
                  marginVertical: spacing(10),
                  marginHorizontal: spacing(5),
                  width: '30%',
                  height: spacing(180),
                }}>
                <Image
                  key={index}
                  style={{
                    width: '100%',
                    height: '100%',
                  }}
                  source={{uri: item?.uri}}
                />
              </TouchableOpacity>
            ) : (
              <AddImage
                onPress={() => onUpload(index)}
                isDisable={index > 0 && !uploadMediaList[0]?.uri}
              />
            ),
          )}
      </View>
      <View>
        <CustomTextInput
          value={media?.website}
          placeholder={'Website Link'}
          onChangeText={text => onChangeInput('website', text)}
        />

        <CustomTextInput
          value={media?.socialMedia}
          placeholder={'Social Media'}
          onChangeText={text => onChangeInput('socialMedia', text)}
        />
        <CustomTextInput
          value={media?.youtube}
          placeholder={'Youtube Video'}
          onChangeText={text => onChangeInput('youtube', text)}
        />
      </View>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginVertical: spacing(10),
        }}>
        <TouchableOpacity
          style={{
            width: '40%',
            // marginLeft: spacing(20),
            flexDirection: 'column',
            justifyContent: 'center',
            alignContent: 'center',
          }}
          onPress={async () => {
            try {
              const file = await DocumentPicker.pick({
                type: [DocumentPicker.types.images],
                copyTo: 'documentDirectory',
              });
              console.log('file', file);
              // const imageData = new FormData();

              // imageData.append('brochure', {
              const imageData = {
                uri: file[0]?.fileCopyUri,
                name: file[0]?.name,

                type: file[0]?.type,
              };
              // });

              console.log('file', imageData);
              setBrochure(imageData);
            } catch (error) {
              if (DocumentPicker.isCancel(error)) {
                // The user canceled the document picker.
              } else {
                throw error;
              }
            }
          }}>
          {!brochure ? (
            <Image
              style={{
                width: 40,
                height: 40,
                alignSelf: 'center',
              }}
              source={require('../../../assets/icon_images/pdfUpload.png')}
            />
          ) : (
            <Image
              style={{
                width: spacing(200),
                height: spacing(100),
                alignSelf: 'center',
                // alignSelf: 'center',
                resizeMode: 'contain',
                marginLeft: spacing(10),
                // tintColor: 'skyblue',
              }}
              source={{uri: brochure?.uri}}
            />
          )}
          <Text
            style={{
              fontSize: 14,
              color: colors.white,
              fontWeight: '300',
              textAlign: 'center',
            }}>
            {'Add Brochure'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            width: '40%',
            // marginLeft: spacing(20),
            flexDirection: 'column',
            justifyContent: 'center',
            alignContent: 'center',
          }}
          onPress={async () => {
            try {
              const file = await DocumentPicker.pick({
                type: [DocumentPicker.types.images],
                copyTo: 'documentDirectory',
              });
              console.log('file', file);
              const imageData = {
                uri: file[0]?.fileCopyUri,
                name: file[0]?.name,

                type: file[0]?.type,
              };

              console.log('file', imageData);
              setLayout(imageData);
            } catch (error) {
              if (DocumentPicker.isCancel(error)) {
                // The user canceled the document picker.
              } else {
                throw error;
              }
            }
          }}>
          {!layout ? (
            <Image
              style={{
                width: 40,
                height: 40,
                alignSelf: 'center',
              }}
              source={require('../../../assets/icon_images/pdfUpload.png')}
            />
          ) : (
            <Image
              style={{
                width: spacing(200),
                height: spacing(100),
                alignSelf: 'center',
                // alignSelf: 'center',
                resizeMode: 'contain',
                marginLeft: spacing(10),
                // tintColor: 'skyblue',
              }}
              source={{uri: layout?.uri}}
            />
          )}
          <Text
            style={{
              fontSize: 14,
              color: colors.white,
              fontWeight: '300',
              textAlign: 'center',
            }}>
            {'Add Layout'}
          </Text>
        </TouchableOpacity>
      </View>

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
            onPress={() => setSelected(3)}>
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
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() => onPressNext()}>
            <TextBox style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
              Update
            </TextBox>
          </TouchableOpacity>
        </LinearGradient>
      </View>
      <PopupView
        cardStyle={{
          width: '85%',
          padding: spacing(30),
          backgroundColor: colors.background,
          borderRadius: spacing(20),
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
        onRequestClose={() => setUploadPopup(false)}
        visible={uploadPopup}>
        <Text style={[styles.hurryText, {textAlign: 'center'}]}>
          {'Sorry. Your file is too large. Only 1MB is allowed.'}
        </Text>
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
            onPress={() => setUploadPopup(false)}
            style={styles.button}>
            <Text style={[styles.hurryText, {textAlign: 'center'}]}>
              {'ok'}
            </Text>
          </TouchableOpacity>
        </LinearGradient>
      </PopupView>
    </View>
  );
}

export function PropertyAmenitiesVillas(props) {
  const {selected, setSelected, projectId, loading, setLoading} = props;
  const [discription, setDiscription] = useState('');
  const [selectedRadio, setSelectedRadio] = useState([]);
  const [optionsAmenities, setOptionsAmenities] = useState([]);
  const {onLogin, fcmToken, user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [highlights, setHighlights] = useState(['']);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    getAmenities();
  }, []);

  const addHighlights = () => {
    let tempPropertyDetails = [...highlights];

    tempPropertyDetails.push('');
    setHighlights(tempPropertyDetails);
  };

  const deleteHighlightsItem = value => {
    let tempPropertyDetails = [...highlights];
    const tempFilterObj = tempPropertyDetails.filter(
      (item, index) => value !== index,
    );
    console.log('tempFilterObj', tempFilterObj);

    setHighlights(tempFilterObj);
  };

  const getAmenities = () => {
    setLoading(true);
    getAmenitiesList(phone, mpin, 'Villas')
      .then(data => {
        if (data.status) {
          let tempAmenities = [];
          data?.responseData?.Amenities &&
            data?.responseData?.Amenities.map((item, index) =>
              tempAmenities.push({
                title: item?.amenity_name,
                value: item?.id,
                selected: false,
              }),
            );

          if (tempAmenities.length > 0) {
            setOptionsAmenities(tempAmenities);
            getData(tempAmenities);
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

  const getData = tempAmenities => {
    setLoading(true);
    getAmenitiesData(phone, mpin, projectId)
      .then(async data => {
        if (data.status) {
          let res = data?.responseData;
          console.log('data', data);
          const split_Array =
            await res?.propety_amenities_details?.amenities?.split(',');
          console.log(
            'split_Array',
            split_Array,
            res?.propety_amenities_details?.amenities,
          );

          split_Array?.map((amenities, index) => {
            tempAmenities.map((item, index) => {
              if (item.value == amenities) {
                tempAmenities[index] = {
                  title: item?.title,
                  value: item?.value,
                  selected: true,
                };
              }
            });
          });

          let highlightList = [];
          if (res?.highlights?.length > 0) {
            res?.highlights?.map((item, index) =>
              highlightList.push(item?.highlight_description),
            );
          } else {
            highlightList = [''];
          }
          console.log('tempAmenities', tempAmenities, highlights);
          setOptionsAmenities(tempAmenities);
          setHighlights(highlightList);
          setDiscription(
            res?.propety_amenities_details?.project_description
              ? res?.propety_amenities_details?.project_description
              : '',
          );
          // setAmenities();
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const setAmenities = (value, index) => {
    let tempObj = [...optionsAmenities];
    console.log('tempObj', tempObj, value, index);
    tempObj[index].selected = !value;
    console.log('tempObj', tempObj);
    setSelectedRadio(tempObj);
  };

  const setHighlightsList = (value, index) => {
    let tempObj = [...highlights];

    tempObj[index] = value;

    setHighlights(tempObj);
  };

  const checkValidation = filterData => {
    if (filterData.length <= 0) {
      setError(true);
      setErrorMsg('Please select atleast one amenities');
      return false;
    }

    // let filterHighlights = highlights.filter((item, index) => !item);
    // console.log('filterData', filterHighlights);
    // if (filterHighlights.length > 0) {
    //   setError(true);
    //   setErrorMsg('Please enter  all highlights  details ');
    //   return false;
    // }

    // if (!discription) {
    //   setError(true);
    //   setErrorMsg('Please enter discription');
    //   return false;
    // }
    setError(false);
    return true;
  };

  function onPressNext() {
    let filterData = optionsAmenities
      .filter((item, index) => item?.selected)
      .map(item => item?.value);

    const body = {
      mobile: phone,
      mpin: mpin,
      property_id: projectId,
      amenities: filterData.toString(),
      description: discription,
      highlights: highlights.filter((item, index) => item !== ''),
    };
    if (checkValidation(filterData)) {
      deleteHighlights(phone, mpin, projectId)
        .then(res => {
          setLoading(true);
          if (res.status) {
            updateProjectsAmenities(body)
              .then(data => {
                if (data.status) {
                  setSelected(3);
                  // setProjectId(data?.responseData);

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
        })
        .catch(er => {
          setError(true);
          setErrorMsg('Something went wrong  ....');
          console.log(er);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }

  return (
    <View style={{width: '85%', marginHorizontal: 25, marginTop: 10}}>
      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property Amenities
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
      <CheckboxGroups
        title={''}
        selected={selectedRadio}
        setSelected={(value, index) => setAmenities(value, index)}
        options={optionsAmenities}
      />

      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property Highlights
      </Text>

      <View>
        {highlights &&
          highlights.map((item, index) => (
            <View
              style={{
                flexDirection: 'row',
                marginHorizontal: spacing(5),
              }}>
              <View style={{width: '85%'}}>
                <CustomTextInput
                  value={highlights[index]}
                  onChangeText={text => setHighlightsList(text, index)}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  width: '80%',
                }}>
                {highlights.length > 1 ? (
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'flex-end',
                      alignContent: 'flex-end',
                      // backgroundColor: colors.primary,
                    }}
                    onPress={value => deleteHighlightsItem(index)}>
                    <Image
                      style={{
                        width: spacing(30),
                        height: spacing(30),
                        marginHorizontal: 10,
                        // borderRadius: 25,
                        tintColor: colors.white,
                      }}
                      resizeMode="contain"
                      source={require('../../../assets/icon_images/delete.png')}
                    />
                  </TouchableOpacity>
                ) : null}
                {highlights.length === index + 1 ? (
                  <TouchableOpacity
                    style={{alignSelf: 'center'}}
                    onPress={() => addHighlights()}>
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

      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property Discription
      </Text>
      <TextArea
        value={discription}
        onChangeText={text => setDiscription(text)}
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
            onPress={() => setSelected(1)}>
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
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() => onPressNext()}>
            <TextBox style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
              Next
            </TextBox>
          </TouchableOpacity>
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
  hurryText: {
    fontSize: 16,
    color: colors.white,

    fontWeight: '500',
    paddingVertical: 5,
  },
});
