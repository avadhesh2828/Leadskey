import React, {useEffect, useState} from 'react';
import {StyleSheet, View, TouchableOpacity, ScrollView} from 'react-native';
import {
  projectsList,
  getPopularProjects,
  realEstateList,
  getOrgainLeadsRequests,
  getAdvertisementByPage,
} from '../../api/auth';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';
import {colors, SCREEN_HEIGHT, spacing} from '../../constants/appStyles';
import Loader from '../../Components/loader';
import ProjectComponent from '../../Components/ProjectComponent';
import ProjectComponent2 from '../../Components/ProjectComponent2';
import SearchInput from '../../Components/SearchInput';
import RealEstateProjectItem from './RealEstateProjectItem';
import onPressTabNavigation from '../../util/navigation';
import MyCarouselImage from '../../Components/ParallaxImageSlider/imageSlider';

export default function RealEstates(props) {
  // console.log('Real Estate Progects');
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [filterList, setFilterList] = useState([]);
  const [isPopularLoading, setPopularLoading] = useState(true);
  const [dataPopular, setDataPopular] = useState([]);
  const [iDs, setIDs] = useState([]);
  const [noData, setNoData] = useState(true);
  const [adsList, setAdsList] = useState([]);

  useEffect(() => {
    setLoading(true);
    getAdvertisementByPage({
      page_id: 7,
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
    getData();
    // getPopularData();
    setSearch('');
  }, []);

  const getData = () => {
    setLoading(true);
    realEstateList(phone, mpin)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setData([...data.responseData].reverse());
          console.log('Real Estate Projects Data  ', data);
          setFilterList([...data.responseData].reverse());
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
      setNoData(true);
    } else if (Array.isArray(filteredName)) {
      setNoData(false);
      setFilterList(filteredName);
    }
  };
  useEffect(() => {
    searchData(search);
  }, [search]);

  function onItemPress(item) {
    console.log('onItemPress<<<<', item);
    getOrgainLeadsRequests(phone, mpin, item?.id)
      .then(data => {
        if (data.status) {
          console.log('Real Estate Projects Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
    props.navigation.navigate('RealEstateDetail', {item});
  }

  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
  }
  function onWalletPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Wallet'})],
      }),
    );
  }
  function onSaveEarnPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'SaveEarn'})],
      }),
    );
  }
  function onProjectsPress() {}

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <SearchInput value={search} onChangeText={text => setSearch(text)} />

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
                {index == 1 ? (
                  <View style={{marginVertical: spacing(10)}}>
                    {isLoading ? <MyCarouselImage adsList={adsList} /> : null}
                  </View>
                ) : null}
                <RealEstateProjectItem
                  onPress={() => onItemPress(item)}
                  item={item}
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
              <TextBox style={{fontSize: 16, color: colors.white}}>
                {filterList?.length > 0
                  ? 'Fetching Data...'
                  : 'Data not available'}
              </TextBox>
            </View>
          )}
        </View>
        <View style={{height: 70}}></View>
      </ScrollView>
      <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="home"
          onHomePress={() => onPressTabNavigation(props.navigation, 'Home')}
          onProfilePress={() =>
            onPressTabNavigation(props.navigation, 'Profile')
          }
          onWalletPress={() =>
            onPressTabNavigation(props.navigation, 'AddProducts')
          }
          onhelpPress={() =>
            onPressTabNavigation(props.navigation, 'AddServices')
          }
          onAddPropertyPress={props.navigation}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});
