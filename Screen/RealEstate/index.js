import React, {useEffect, useState, useCallback, useRef} from 'react';
import {StyleSheet, View, FlatList, RefreshControl,Alert, Text, Modal} from 'react-native';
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
import BottomSheetFilterComponent from '../../Components/FilterSheet';

export default function RealEstates(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [filterList, setFilterList] = useState([]);
  const [adsList, setAdsList] = useState([]);
  const [isVisible, setModalVisibility] = useState(false);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 0,
    per_page: 10,
    total: 10,
  });

  const refFilterSheet = useRef(null);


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

  const FilterOption = () => {

  }

  const handleOpenBottomSheet = useCallback(() => {
    setModalVisibility(true)
    //refFilterSheet.current?.expand();
  }, []);

  const onClose = () => {
    refFilterSheet.current?.close()
    setModalVisibility(false)
  }

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      {/* <Modal visible={isVisible} animationType='slide'>
        <View style={styles.modalBackground}>
          <BottomSheetFilterComponent filterRef={refFilterSheet} />
        </View>
      </Modal> */}
      <BottomSheetFilterComponent onClose={onClose} isVisible = {isVisible} filterRef={refFilterSheet} />
      <View style={{flex: 1, width: '100%'}}>
        <SearchInput value={search} 
           onPressFilterIcon= {handleOpenBottomSheet}
           onChangeText={text => setSearch(text)} />
        {console.log('filterList', filterList)}
       
        <View style={{height: 70}}></View>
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
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent black background
    justifyContent: 'center',
    alignItems: 'center',
    height:'100%'
  },
});
