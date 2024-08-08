import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Alert,
} from 'react-native';

import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../../../Components/textBox';
import Header from '../../../Components/Header';
import {
  fillterAllAgentProperties,
  getAgentCities,
  getAgentProfileDetails,
  getAgentsCityList,
  getAgentsSearchProperty,
  getAgentsStateList,
  getCityList,
  getStateList,
  myRealestateProjects,
  needTelecaller,
} from '../../../api/auth';
import {useUserInfo} from '../../../contexts/userInfo';
import {
  colors,
  isIos,
  SCREEN_HEIGHT,
  spacing,
} from '../../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MCIcon from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Loader from '../../../Components/loader';

import AgentPropertiesItem from './AgentLandingScreenItem';
import SearchInput from '../../../Components/SearchInput';
import {getAllListAgentProperties} from '../../../api/auth';
import {Dropdown} from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {fillterAgentProperties} from '../../../api/auth';
import {isEmpty} from 'lodash';
import CheckboxGroups from '../../../Components/checkboxGroups';

export default function AgentLandingScreen(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;

  // console.log('User data is ', user);
  const [isLoading, setLoading] = useState(true);
  const [cities, setCities] = useState({});
  const [showDialog, setShowDialog] = React.useState(false);

  const [data, setData] = useState([]);
  const [citiesList, setCitiesList] = useState([]);
  const [citiesFillterList, setCitiesFillterList] = useState([]);

  const [selectedItem, setSelectedItem] = useState();
  const [search, setSearch] = useState('');
  const [stateList, setStateList] = useState([]);
  const [state, setState] = useState({});
  const [propertyType, setPropertyType] = useState([]);
  const [openFilters, setOpenFilters] = useState(false);
  const [profileData, setProfileData] = useState({});
  const [propertyList, setpPropertyList] = useState([
    {
      title: 'Flats',
      value: 'Flats',
      selected: false,
    },
    {
      title: 'Plots',
      value: 'Plots',
      selected: false,
    },
    {
      title: 'Villas',
      value: 'Villas',
      selected: false,
    },
  ]);
  const [errors, setError] = useState(false);

  const setPropertyTypeList = (value, index) => {
    let tempObj = [...propertyList];
    console.log('tempObj', tempObj, value, index);
    tempObj[index].selected = !value;
    console.log('tempObj', tempObj);
    setPropertyType(tempObj);
  };

  useEffect(() => {
    getData();
    getAgentsProfileData();
  }, []);

  const getData = () => {
    setLoading(true);
    getAllListAgentProperties({mobile: phone, mpin: mpin})
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setData(data.responseData);
          console.log('getTelecallingProjects', data.responseData);
          // setFilterList([...Projects, ...reProjects]);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  const getStateDataList = () => {
    setLoading(true);
    getAgentsStateList(phone, mpin)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let tempState = [];

          data?.responseData?.property_states?.map((item, index) =>
            tempState.push({label: item?.state_name, value: item?.state_id}),
          );
          getCitiesData(tempState);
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

  const getCitiesData = text => {
    // onChangeInput('state', text);

    setLoading(true);
    getAgentsCityList(phone, mpin, text?.value)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let tempState = [];

          data?.responseData?.property_cities?.map((item, index) =>
            tempState.push({label: item?.city_name, value: item?.city_id}),
          );
          setCitiesList(tempState);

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

  // const getCitiesData = selectCity => {
  //   setLoading(true);
  //   getAgentCities(phone, mpin)
  //     .then(data => {
  //       if (data.status) {
  //         // let Projects = data.responseData?.Projects || [];
  //         // let reProjects = data.responseData?.Real_Estate_Project || [];
  //         console.log('setCitiesList', data.responseData, selectCity);
  //         setCitiesList(data.responseData);
  //         let filterTemp = data?.responseData.filter(
  //           item => selectCity === item?.cityid,
  //         );
  //         setCities(filterTemp[0]);
  //         console.log('filterTemp', filterTemp[0]);
  //         // setFilterList([...Projects, ...reProjects]);
  //       }
  //     })
  //     .catch(er => {
  //       console.log(er);
  //     })
  //     .finally(() => {
  //       console.log('Projects finally bllock');
  //       setLoading(false);
  //     });
  // };

  const filterProperties = search => {
    setLoading(true);
    getAgentsSearchProperty(phone, mpin, search)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          setData(data?.responseData);
          console.log('Projects Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const filterAllProperties = cityId => {
    if (!state?.value) {
      setError(true);
      return;
    }
    setLoading(true);
    let temp = [];

    propertyType.map((item, index) => item?.selected && temp.push(item?.value));
    fillterAllAgentProperties(phone, mpin, state?.value, cities?.value, temp)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setData(data?.responseData?.search_properties);
          console.log(
            'properties filter',
            data?.responseData?.search_properties,
          );
          // setFilterList([...Projects, ...reProjects]);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  const getFillterAgentProperties = searchText => {
    setLoading(true);
    if (!searchText) {
      getData();
      return;
    }
    getAgentsSearchProperty(phone, mpin, searchText)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setData(data?.responseData?.search_properties);
          console.log(
            'properties filter',
            data?.responseData?.search_properties,
          );
          // setFilterList([...Projects, ...reProjects]);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  const getAgentsProfileData = () => {
    setLoading(true);

    getAgentProfileDetails(phone, mpin)
      .then(data => {
        console.log('profileData', data?.responseData?.city);
        setProfileData(data?.responseData);
        getStateDataList(data?.responseData?.city);
      })
      .catch(er => {
        // props.navigation.navigate('AddTelecallerProfile');
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  function onPressProject() {
    props.navigation.navigate('MyProjects');
  }

  function onProjectsPress() {
    props.navigation.navigate('Projects');
    // props.navigation.dispatch(
    //   StackActions.reset({
    //     index: 0,
    //     actions: [NavigationActions.navigate({routeName: 'Projects'})],
    //   }),
    // );
  }

  function onPressNavigation(screenName) {
    props.navigation.navigate(screenName);
  }

  return isLoading ? (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        height: SCREEN_HEIGHT - 200,
      }}>
      <Loader large />
    </View>
  ) : (
    <>
      <View
        style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
        {/* <HeaderBackButton {...props} title={'My Properties'} /> */}
        <ScrollView style={{flex: 1, width: '100%'}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              padding: 20,
            }}>
            <TouchableOpacity
              onPress={() => {
                props.navigation.dispatch(
                  StackActions.reset({
                    index: 0,
                    actions: [NavigationActions.navigate({routeName: 'Home'})],
                  }),
                );
              }}>
              <Ionicons name="home" size={30} color={colors.white} />
            </TouchableOpacity>
            <Text style={styles.realstateText}>Agent Dashboard</Text>

            {/* <TouchableOpacity
              style={{
                borderRadius: 30,
                borderColor: colors.background3,
                borderWidth: 2,
                paddingVertical: 5,
                paddingHorizontal: spacing(15),
              }}
              onPress={() => onPressNavigation('AddProperty')}>
              <Text style={styles.realstateText}>+</Text>
            </TouchableOpacity> */}
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
              padding: 20,
            }}>
            <MaterialCommunityIcons
              name="map-marker-outline"
              size={20}
              color={colors.red}
            />
            <Text
              style={[
                styles.realstateText,
                {fontSize: 14, marginTop: spacing(0)},
              ]}>
              {profileData?.state_name}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}>
            <SearchInput
              withIcon={true}
              value={search}
              onChangeText={text => setSearch(text)}
              textInputStyle={{
                margin: spacing(5),
                marginRight: 0,
                padding: spacing(10),
              }}
              onClickIcon={text => getFillterAgentProperties(text)}
            />
            <TouchableOpacity onPress={() => setOpenFilters(!openFilters)}>
              <MaterialCommunityIcons
                name="filter-variant"
                size={30}
                color={colors.white}
              />
            </TouchableOpacity>
          </View>
          {openFilters ? (
            <View
              style={{
                flex: 1,
                paddingVertical: 20,
                // paddingHorizontal: 10,
                marginHorizontal: 20,
                backgroundColor: colors.background2,
                marginVertical: 10,
                shadowColor: colors.black,
                shadowOffset: {width: 10, height: 10},
                shadowOpacity: 1,
                shadowRadius: 5,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  paddingHorizontal: 20,
                }}>
                <Dropdown
                  style={[styles.dropdown, {}]}
                  containerStyle={{
                    backgroundColor: colors.background3,
                  }}
                  itemTextStyle={{color: colors.background}}
                  activeColor={colors.gray}
                  placeholderStyle={{color: colors.background}}
                  selectedTextStyle={{color: colors.background}}
                  inputSearchStyle={{color: colors.background}}
                  iconStyle={styles.iconStyle}
                  data={stateList}
                  search
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  placeholder="Select State"
                  searchPlaceholder="Search state"
                  value={state}
                  onChange={item => {
                    // setQualification(QualificationList.value);
                    console.log('sleceted City========', item);
                    setState(item);
                    setCities({});
                    setError(false);
                    getCitiesData(item);
                    // getFillterAgentProperties(item?.cityid);
                  }}
                  renderRightIcon={() => (
                    <MCIcon
                      name="keyboard-arrow-down"
                      size={30}
                      color={colors.white}
                    />
                  )}
                />
                {/* <TouchableOpacity
              style={{
                borderRadius: 30,
                borderColor: colors.background3,
                borderWidth: 2,
                paddingVertical: 5,
                paddingHorizontal: spacing(15),
              }}
              onPress={() => onPressNavigation('AddProperty')}>
              <Text style={styles.realstateText}>+</Text>
            </TouchableOpacity> */}
              </View>
              {errors ? (
                <Text
                  style={[
                    styles.realstateText,
                    {
                      color: colors?.red,
                      textAlign: 'left',
                      fontWeight: '400',
                      fontSize: spacing(12),
                    },
                  ]}>
                  * Please select state
                </Text>
              ) : null}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  paddingHorizontal: 20,
                }}>
                <Dropdown
                  style={[styles.dropdown, {}]}
                  containerStyle={{
                    backgroundColor: colors.background3,
                  }}
                  itemTextStyle={{color: colors.background}}
                  activeColor={colors.gray}
                  placeholderStyle={{color: colors.background}}
                  selectedTextStyle={{color: colors.background}}
                  inputSearchStyle={{color: colors.background}}
                  iconStyle={styles.iconStyle}
                  data={citiesList}
                  search
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  placeholder="Select City"
                  searchPlaceholder="Search..."
                  value={cities}
                  onChange={item => {
                    // setQualification(QualificationList.value);
                    console.log('sleceted City========', item);
                    setCities(item);
                    // getFillterAgentProperties(item?.cityid);
                  }}
                  renderRightIcon={() => (
                    <MCIcon
                      name="keyboard-arrow-down"
                      size={30}
                      color={colors.white}
                    />
                  )}
                />
                {/* <TouchableOpacity
              style={{
                borderRadius: 30,
                borderColor: colors.background3,
                borderWidth: 2,
                paddingVertical: 5,
                paddingHorizontal: spacing(15),
              }}
              onPress={() => onPressNavigation('AddProperty')}>
              <Text style={styles.realstateText}>+</Text>
            </TouchableOpacity> */}
              </View>

              <View
                style={{
                  width: '100%',
                }}>
                <CheckboxGroups
                  mainContainerStyle={{
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    marginLeft: spacing(20),
                  }}
                  title={''}
                  selected={propertyType}
                  setSelected={(value, index) =>
                    setPropertyTypeList(value, index)
                  }
                  options={propertyList}
                />
              </View>

              <TouchableOpacity
                style={{
                  borderRadius: 30,
                  backgroundColor: colors.background,
                  borderWidth: 2,
                  paddingVertical: spacing(10),
                  marginVertical: spacing(15),
                  width: '40%',
                  alignSelf: 'center',
                  borderColor: colors.borderDarkGray,
                  borderWidth: 1,
                  shadowColor: colors.black,
                  shadowOffset: {width: 5, height: 5},
                  shadowOpacity: 1,
                  shadowRadius: 3,
                }}
                onPress={() => filterAllProperties()}>
                <Text
                  style={{
                    fontSize: 18,
                    color: colors.white,

                    fontWeight: '600',
                    textAlign: 'center',
                  }}>
                  Filter
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}
          <View
            style={{
              flexDirection: 'column',
              marginTop: 5,
              marginBottom: spacing(50),
            }}>
            {/* <SearchInput
              value={search}
              onChangeText={text => filterProperties(text)}
            /> */}

            <Text
              style={[
                styles.realstateText,
                {textAlign: 'left', marginLeft: spacing(30)},
              ]}>
              Select a property to sell
            </Text>

            {(citiesFillterList.length > 0 ? citiesFillterList : data).map(
              (item, index) => (
                <>
                  <AgentPropertiesItem
                    item={item}
                    index={index}
                    navigation={props.navigation}
                    filterList={item}
                    propertyId={item?.id}
                    phone={phone}
                    mpin={mpin}
                  />
                </>
              ),
            )}

            {citiesFillterList.length <= 0 && data.length <= 0 ? (
              <View
                style={{
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: '20%',
                }}>
                <Ionicons
                  name="home"
                  size={spacing(100)}
                  color={colors.white}
                />
                <Text style={[styles.realstateText, {marginTop: spacing(20)}]}>
                  No Properties Found
                </Text>
              </View>
            ) : null}
          </View>
        </ScrollView>
        <View
          style={{
            width: '100%',
            justifyContent: 'space-around',
            alignItems: 'center',
            position: 'absolute',
            bottom: 0,

            paddingVertical: spacing(10),
            backgroundColor: colors.background3,
            flexDirection: 'row',
          }}>
          <TouchableOpacity
            onPress={() => props.navigation.navigate('AgentProperties')}
            style={{
              borderRadius: spacing(20),
              marginHorizontal: spacing(10),
            }}>
            <TextBox
              // fontSize={24}

              style={{
                textAlign: 'center',
                fontSize: 16,
                color: 'white',
                fontWeight: 'bold',
              }}>
              My Properties
            </TextBox>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => props.navigation.navigate('AuthAgentEnquiries')}
            style={{
              borderRadius: spacing(20),
              marginHorizontal: spacing(10),
            }}>
            <TextBox
              // fontSize={24}

              style={{
                textAlign: 'center',
                fontSize: 16,
                color: 'white',
                fontWeight: 'bold',
              }}>
              Enquiries
            </TextBox>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              props.navigation.navigate('AgentProfile', {from: 'home'})
            }
            style={{
              borderRadius: spacing(20),
              marginHorizontal: spacing(10),
            }}>
            <TextBox
              // fontSize={24}

              style={{
                textAlign: 'center',
                fontSize: 16,
                color: 'white',
                fontWeight: 'bold',
              }}>
              Profile
            </TextBox>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  lableText: {
    fontSize: 10,
    color: colors.white,
  },
  priceText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },
  tochLabel: {
    color: colors.primaryLight,
    fontSize: 20,
    fontWeight: '300',
    textAlign: 'center',
  },
  telecallerTest: {
    fontSize: 25,
    color: colors.primaryLight,

    fontWeight: '300',
    width: '90%',
    paddingLeft: 20,
  },
  languageTab: {
    backgroundColor: colors.background,
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 5,

    height: 50,

    borderColor: colors.background3,
    borderWidth: 5,
    shadowColor: colors.background,
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,

    fontWeight: '600',
    textAlign: 'center',
    marginLeft: spacing(10),
    marginTop: spacing(5),
  },
  uploadContactsText: {
    fontSize: 14,
    color: colors.primary,

    fontWeight: '400',
    textAlign: 'center',
    alignSelf: 'center',
  },
  hurryText: {
    fontSize: 16,
    color: colors.white,

    fontWeight: '500',
    paddingVertical: 5,
    width: '80%',
  },
  cardStyle: {
    width: '85%',
    marginVertical: spacing(20),
    backgroundColor: colors.background3,
    paddingVertical: spacing(20),
    borderRadius: spacing(20),
    // flexDirection:'row',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 1,
  },
  button: {
    width: '20%',
    padding: spacing(8),
    backgroundColor: colors.background,
    borderColor: colors.background2,
    borderWidth: 1,
    color: 'white',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: spacing(20),
  },
  dropdown: {
    width: '100%',

    backgroundColor: 'transparent',
    // backgroundColor: colors.red,
    borderColor: '#ced4da',

    paddingVertical: isIos ? 10 : undefined,

    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: 'white',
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
    borderWidth: 0,
    borderColor: colors.gray,
  },
  icon: {
    marginRight: 5,
    color: colors.gray2,
  },
  selectedStyle: {
    borderRadius: 12,
  },
});
