import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import TextBox from '../../../Components/textBox';
import {
  getAdvertisementByPage,
  getCityList,
  getStateList,
  myRealestateAllAgents,
} from '../../../api/auth';
import {useUserInfo} from '../../../contexts/userInfo';
import {
  colors,
  isIos,
  SCREEN_HEIGHT,
  spacing,
} from '../../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Loader from '../../../Components/loader';

import RealEstateAgentsItem from './RealEstateAgentsItem';
import {Dropdown} from 'react-native-element-dropdown';
import LinearGradient from 'react-native-linear-gradient';
import MyCarouselImage from '../../../Components/ParallaxImageSlider/imageSlider';

export default function RealEstateAgents(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;

  // console.log('User data is ', user);
  const [isLoading, setLoading] = useState(true);

  const [showDialog, setShowDialog] = React.useState(false);

  const [data, setData] = useState([]);
  const [filterList, setFilterList] = useState([]);

  const [showDialog2, setShowDialog2] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmText, setConfirmText] = useState('OK');
  const [cancelText, setCancelText] = useState('Cancel');
  const [pay_type, setPay_type] = useState(1);
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);
  const [uploadPopup, setUploadPopup] = useState(false);
  const [selectedItem, setSelectedItem] = useState();
  const [search, setSearch] = useState('');
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);

  const [agentProfileDetails, setAgentProfileDetails] = useState({
    state: {},
    city: {},
  });
  const [adsList, setAdsList] = useState([]);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 0,
    per_page: 10,
    total: 10,
  });

  useEffect(() => {
    setLoading(true);
    getAdvertisementByPage({
      page_id: 8,
    })
      .then(data => {
        if (data?.status) {
          setAdsList(data?.responseData);
          // setFatherName(data.responseData.father_name);
          // setEmail(data.responseData.email);
          // setAddress(data.responseData.address);
          console.log('Youtube Video of user ', data);
        }
      })
      .catch(er => {
        console.log('Error', er);
      })
      .finally(() => {
        console.log('Youtube Video finally bllock');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    getData(pagination?.per_page, pagination?.current_page);
    getStateDataList();
  }, []);

  const getData = (perPage, currentPage) => {
    setLoading(true);
    myRealestateAllAgents(perPage, currentPage, phone, mpin)
      .then(data => {
        console.log('getAuthAgentMyProperties', data);
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setData(prevData => [
            ...prevData,
            ...data?.responseData?.agents?.data,
          ]);
          setPagination({
            current_page: data?.responseData?.agents?.current_page,
            last_page: data?.responseData?.agents?.last_page,
            per_page: data?.responseData?.agents?.per_page,
            total: data?.responseData?.agents?.total,
          });
          // setData(data?.responseData?.agents);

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

  const getFillterAgentProperties = () => {
    // setLoading(true);
    // // if (!searchText) {
    // //   getData();
    // //   return;
    // // }
    // const {state, city} = agentProfileDetails;
    // searchAgentsProfiles(phone, mpin, state?.value, city?.value)
    //   .then(data => {
    //     if (data.status) {
    //       // let Projects = data.responseData?.Projects || [];
    //       // let reProjects = data.responseData?.Real_Estate_Project || [];
    //       setData(data?.responseData?.search_agents);
    //       console.log('properties filter', data?.responseData?.search_agents);
    //       // setFilterList([...Projects, ...reProjects]);
    //     }
    //   })
    //   .catch(er => {
    //     console.log(er);
    //   })
    //   .finally(() => {
    //     console.log('Projects finally bllock');
    //     setLoading(false);
    //   });
  };

  const getStateDataList = () => {
    setLoading(true);
    getStateList(phone, mpin)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let tempState = [];

          data?.responseData?.States?.map(item =>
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
  const getCityDataList = text => {
    onChangeInput('state', text);

    setLoading(true);
    getCityList(phone, mpin, text?.value)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let tempState = [];

          data?.responseData?.Cities?.map(item =>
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

  function handleLoadMore() {
    if (pagination?.current_page <= pagination?.last_page) {
      getData(10, pagination?.current_page + 1);
    }
  }

  const renderFooter = () => {
    if (isLoading)
      return <ActivityIndicator size={'large'} color={colors.primary} />;
    if (pagination.current_page >= pagination.last_page) {
      return (
        <View style={styles.noMoreDataContainer}>
          <Text
            style={{
              color: colors.white,
              textAlign: 'center',
            }}>
            No more data available
          </Text>
        </View>
      );
    }
    return null;
  };

  const onRefresh = () => {
    getData(10, 1);
    setPagination({
      current_page: 1,
      last_page: 0,
      per_page: 10,
      total: 10,
    });
  };

  return (
    // isLoading ? (
    //   <View
    //     style={{
    //       justifyContent: 'center',
    //       alignItems: 'center',
    //       flex: 1,
    //       height: SCREEN_HEIGHT - 200,
    //     }}>
    //     <Loader large />
    //   </View>
    // ) : (
    <>
      <View
        style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
        {/* <HeaderBackButton {...props} title={'My Properties'} /> */}
        <View style={{flex: 1, width: '100%'}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              padding: 20,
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
            <Text style={styles.realstateText}>REAL ESTATE AGENTS</Text>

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
              flexDirection: 'column',
              marginTop: 5,
              marginHorizontal: spacing(10),
            }}>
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
              value={agentProfileDetails.city}
              onChange={text => {
                console.log('text', text);
                onChangeInput('city', text);
              }}
              data={cityList}
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'center',
              }}>
              <TouchableOpacity
                style={{
                  width: '80%',
                  // borderRadius: 5,

                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                onPress={() => getFillterAgentProperties()}>
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    marginTop: 10,
                    borderRadius: 20,
                    width: '30%',
                    height: 30,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <TextBox
                    style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                    Search
                  </TextBox>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: '80%',
                  // borderRadius: 5,

                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                onPress={() => {
                  getData(),
                    setAgentProfileDetails({
                      state: {},
                      city: {},
                    });
                }}>
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    marginTop: 10,
                    borderRadius: 20,
                    width: '30%',
                    height: 30,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <TextBox
                    style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                    Reset
                  </TextBox>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'column',
              marginTop: 5,
              paddingBottom: spacing(250),
            }}>
            {/* <SearchInput
              value={search}
              onChangeText={text => setSearch(text)}
            /> */}

            {data && data.length > 0 ? (
              <FlatList
                data={data}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}, index) => {
                  return (
                    <View key={index}>
                      {index == 2 ? (
                        <View style={{marginVertical: spacing(10)}}>
                          {isLoading ? (
                            <MyCarouselImage adsList={adsList} />
                          ) : null}
                        </View>
                      ) : null}
                      <RealEstateAgentsItem
                        item={item}
                        index={index}
                        navigation={props.navigation}
                        phone={phone}
                        mpin={mpin}
                        key={index}
                      />
                    </View>
                  );
                }}
                style={styles.userList}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.1}
                refreshControl={
                  <RefreshControl
                    onRefresh={() => onRefresh()}
                    enabled={true}
                  />
                }
                ListFooterComponent={renderFooter}
                getItemLayout={(data, index) => ({
                  length: 100,
                  offset: 100 * index,
                  index,
                })}
              />
            ) : (
              <View
                style={{
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: '50%',
                }}>
                <Ionicons
                  name="home"
                  size={spacing(100)}
                  color={colors.white}
                />
                <Text style={[styles.realstateText, {marginTop: spacing(20)}]}>
                  No Real estate agents Found
                </Text>
              </View>
            )}
          </View>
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
    height: 40,
    backgroundColor: colors.background3,
    // backgroundColor: colors.red,
    // borderColor: '#ced4da',
    // borderWidth: 1,
    borderRadius: 10,
    paddingVertical: isIos ? 10 : undefined,
    marginLeft: 5,
    marginRight: 5,
    // marginVertical: 5,
    paddingHorizontal: spacing(20),
    // paddingVertical: 5,
    width: '95%',
    marginVertical: spacing(10),
    marginHorizontal: spacing(20),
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
