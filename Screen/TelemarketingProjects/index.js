import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { projectsList, getPopularProjects, needTelecaller, getServicesDetails } from '../../api/auth';
import { NavigationActions, StackActions } from 'react-navigation';
import TabBar from '../../Components/TabBar';
import TextBox from '../../Components/textBox';
import { useUserInfo } from '../../contexts/userInfo';
import { colors, SCREEN_HEIGHT, spacing } from '../../constants/appStyles';
import Loader from '../../Components/loader';
import SearchInput from '../../Components/SearchInput';
import TelemarketingProjectItem from './TelemarketingProjectItem';
import Header from '../../Components/Header';
import { HeaderTab } from '../ShareAndEarnUser';
import { getProductsDetails } from '../../api/products';
import TelecallerShiftModal from './ShiftSelection';

export default function TelemarketingProjects(props) {
  const { user } = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [filterList, setFilterList] = useState([]);
  const [isPopularLoading, setPopularLoading] = useState(true);
  const [dataPopular, setDataPopular] = useState([]);
  const [iDs, setIDs] = useState([]);
  const [selectedTab, setSelected] = useState(1);
  const [shiftSelectionVisibile, setShitfSelectionVisibility] = useState(false);
  const [selectedShift, setShift] = useState(null)

  const params = props?.navigation?.state?.params;
  const isCallerDedicated = params.caller_type === '1'
  // products & services list in tabs


  useEffect(() => {
    getData();
    setSearch('');
  }, []);

  const getProductsData = (selectedOption) => {
    setSelected(selectedOption)
    setLoading(true);
    getProductsDetails({
      mobile: phone,
      mpin: mpin,
    })
      .then(data => {
        if (data?.data.status) {
          // let Projects = data?.data.responseData?.Projects || [];
          // let reProjects = data?.data.responseData?.Real_Estate_Project || [];
          let fillterData = [];
          fillterData = data?.data?.responseData?.products?.filter(
            item => item?.status === 1,
          );
          setData(fillterData);
          console.log('Products', data?.data, fillterData);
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

  const getServices = (selectedOption) => {
    setSelected(selectedOption)
    setLoading(true);
    getServicesDetails({
      mobile: phone,
      mpin: mpin,
    })
      .then(data => {
        if (data?.data.status) {
          // let Projects = data?.data.responseData?.Projects || [];
          // let reProjects = data?.data.responseData?.Real_Estate_Project || [];
          let fillterData = [];
          fillterData = data?.data?.responseData?.service?.filter(
            item => item?.status === 1,
          );
          setData(fillterData);
          console.log('myRealestateProjects', data?.data, fillterData);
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

  const getData = () => {
    setLoading(true);
    needTelecaller(phone, mpin)
      .then(data => {
        if (data.status) {
          let Projects = data.responseData?.Projects || [];
          let reProjects = data.responseData?.Real_Estate_Project || [];

          reProjects = reProjects.map(item => ({
            ...item,
            isRealEstate: true,
          }));
          Projects = Projects.map(item => ({
            ...item,
            isRealEstate: false,
          }));
          setData([...Projects, ...reProjects]);
          console.log('getTelecallingProjects', data, Projects, reProjects);
          setFilterList([...Projects, ...reProjects]);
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

  const searchData = e => {
    // setLoading(true);
    let text = e.toLowerCase();
    // let trucks = data
    setFilterList(data);
    let filteredName = data.filter(item => {
      return item.project_name.toLowerCase().match(text);
    });
    if (!text || text === '') {
      setFilterList(data);
    } else if (!Array.isArray(filteredName) && !filteredName.length) {
      // set no data flag to true so as to render flatlist conditionally
      // setNoData(true);
    } else if (Array.isArray(filteredName)) {
      // setNoData(false);
      setFilterList(filteredName);
    }
  };

  useEffect(() => {
    searchData(search);
  }, [search]);

  function onItemPress(item) {
    setShitfSelectionVisibility(true)
    console.log('onItemPress', props);
    // props.navigation.navigate('Flats', {
    //   projectId: item.id,
    // });
  }

  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({ routeName: 'Home' })],
      }),
    );
  }
  function onWalletPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({ routeName: 'AddProducts' })],
      }),
    );
  }
  function onSaveEarnPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({ routeName: 'SaveEarn' })],
      }),
    );
  }
  function onProjectsPress() { }

  return (
    <View style={{ flex: 1, width: '100%', backgroundColor: colors.background }}>

      <View
        style={{
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
          paddingHorizontal: spacing(20),
        }}>
        <HeaderTab
          selected={selectedTab}
          value={1}
          onPress={() => setSelected(1)}
          title={'Properties'}
        />
        <HeaderTab
          selected={selectedTab}
          value={2}
          onPress={() => getProductsData(2)}
          title={'Products'}
        />
        <HeaderTab
          selected={selectedTab}
          value={3}
          onPress={() => getServices(3)}
          title={'Services'}
        />
      </View>
      <ScrollView style={{ flex: 1, width: '100%' }}>
        <SearchInput value={search} onChangeText={text => setSearch(text)} />
        <View style={{ height: 10 }}></View>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            // marginHorizontal: 20,
          }}>
          {isLoading ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                flex: 1,
                height: SCREEN_HEIGHT - 200,
              }}>
              <Loader large />
            </View>
          ) : filterList.length ? (
            filterList.map((item, index) => (
              <View>
                <TelemarketingProjectItem
                  // proceedForShiftSelection={proceedForShiftSelection}
                  isCallerDedicated={isCallerDedicated}
                  onPress={() => onItemPress(item)}
                  // item={{
                  //   ...item,
                  //   status: 1,
                  //   paid_amount: 0,
                  //   tele_budget: 0,
                  // }}
                  item={item}
                  refetchData={getData}
                  navigation={props.navigation}
                />
              </View>
            ))
          ) : (
            <View
              style={{
                flexDirection: 'row',
                borderRadius: 5,
                backgroundColor: colors.background2,
                marginHorizontal: 20,
                marginVertical: 5,
                // width: "80%",
                padding: 10,
                alignItems: 'center',
                // elevation: 2,
                justifyContent: 'center',
                flex: 1,
              }}>
              <TextBox style={{ fontSize: 16, color: colors.white }}>
                Data not available
              </TextBox>
            </View>
          )}
        </View>
        <View style={{ height: 70 }}></View>
      </ScrollView>
      <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="projects"
          onHomePress={onHomePress}
          onWalletPress={onWalletPress}
          onSaveEarnPress={onSaveEarnPress}
          onProfilePress={onProjectsPress}
        />
      </View>
      {shiftSelectionVisibile && (
        <TelecallerShiftModal
          closeModal={() => setShitfSelectionVisibility(false)}
          selectedShift={selectedShift}
          setShift={selectedShift}
        />
      )
      }
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});
