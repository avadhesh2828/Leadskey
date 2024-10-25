import React, {useEffect, useState, useCallback} from 'react';
import {StyleSheet, View, FlatList, RefreshControl, Text} from 'react-native';
import {
  getOrgainLeadsRequests,
  getAdvertisementByPage,
  myRealestateAllProjects,
} from '../../api/auth';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';
import {colors, spacing} from '../../constants/appStyles';
import SearchInput from '../../Components/SearchInput';
import RealEstateProjectItem from './RealEstateProjectItem';
import onPressTabNavigation from '../../util/navigation';
import MyCarouselImage from '../../Components/ParallaxImageSlider/imageSlider';
import {ActivityIndicator} from 'react-native-paper';

export default function RealEstates(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [filterList, setFilterList] = useState([]);
  const [adsList, setAdsList] = useState([]);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 0,
    per_page: 10,
    total: 10,
  });

  useEffect(() => {
    setLoading(true);
    getAdvertisementByPage({page_id: 7})
      .then(data => {
        if (data?.status) {
          setAdsList(data?.responseData);
          console.log('Advertisement Data', data);
        }
      })
      .catch(er => {
        console.log('Error', er);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    getData(pagination.per_page, pagination.current_page);
    setSearch('');
  }, []);
  const getData = (perPage, currentPage) => {
    setLoading(true);
    myRealestateAllProjects(perPage, currentPage)
      .then(data => {
        if (data) {
          // const reversed = new Map([...map1].reverse());
          setData(prevData => [...prevData, ...data.data]);
          setPagination({
            current_page: data?.current_page,
            last_page: data?.last_page,
            per_page: data?.per_page,
            total: data?.total,
          });
          setFilterList(prevData => [...prevData, ...data.data]);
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
    let text = e.toLowerCase();
    setFilterList(data);
    let filteredName = data.filter(item => {
      return item.property_name.toLowerCase().match(text);
    });
    if (!text || text === '') {
      setFilterList(data);
    } else if (!filteredName.length) {
      setNoData(true);
    } else {
      setNoData(false);
      setFilterList(filteredName);
    }
  };

  useEffect(() => {
    searchData(search);
  }, [search]);

  const onItemPress = useCallback(
    item => {
      console.log('onItemPress', item);
      getOrgainLeadsRequests(phone, mpin, item.id)
        .then(data => {
          if (data.status) {
            console.log('Real Estate Projects Data', data);
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          setLoading(false);
        });
      props.navigation.navigate('RealEstateDetail', {item});
    },
    [phone, mpin],
  );

  const handleLoadMore = () => {
    if (pagination?.current_page < pagination?.last_page) {
      getData(pagination.per_page, pagination.current_page + 1);
    }
  };

  const renderFooter = () => {
    if (isLoading)
      return <ActivityIndicator size={'small'} color={colors.primary} />;
    if (pagination.current_page >= pagination.last_page) {
      return (
        <View style={styles.noMoreDataContainer}>
          <Text
            style={{
              color: colors.white,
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
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <View style={{flex: 1, width: '100%'}}>
        <SearchInput value={search} onChangeText={text => setSearch(text)} />
        {console.log('filterList', filterList)}
        <View style={styles.container}>
          {filterList.length > 0 ? (
            <FlatList
              data={filterList}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <View key={index}>
                  {index === 1 && (
                    <View style={{marginVertical: spacing(10)}}>
                      {isLoading ? <MyCarouselImage adsList={adsList} /> : null}
                    </View>
                  )}
                  <RealEstateProjectItem
                    onPress={() => onItemPress(item)}
                    item={item}
                  />
                </View>
              )}
              style={styles.userList}
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.1}
              ListFooterComponent={renderFooter}
              refreshControl={
                <RefreshControl onRefresh={() => onRefresh()} enabled={true} />
              }
              getItemLayout={(data, index) => ({
                length: 100,
                offset: 100 * index,
                index,
              })}
            />
          ) : (
            <View style={styles.noDataContainer}>
              <TextBox style={{fontSize: 16, color: colors.white}}>
                {filterList.length > 0
                  ? 'Fetching Data...'
                  : 'Data not available'}
              </TextBox>
            </View>
          )}
        </View>
        <View style={{height: 70}}></View>
      </View>
      <View style={styles.tabBarContainer}>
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
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: spacing(80),
  },
  noDataContainer: {
    flexDirection: 'row',
    borderRadius: 5,
    backgroundColor: colors.background2,
    marginHorizontal: 20,
    marginVertical: 5,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  noMoreDataContainer: {
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noMoreDataText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  tabBarContainer: {
    width: '100%',
    height: 50,
    borderTopColor: '#ddd',
    borderTopWidth: 1,
  },
});
