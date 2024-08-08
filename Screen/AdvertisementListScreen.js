// screens/UserListScreen.js
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {Button, TextInput} from 'react-native-paper';

import NoDataCard from '../Components/NoDataCard';
import Loader from '../Components/loader';

import SubscriptionPopup from '../Components/SubscriptionPopup';

import {v4 as uuidv4} from 'uuid';

import onPressTabNavigation from '../util/navigation';
import RazorPayAds from '../Services/razorPayAds';
import {RefreshControl, TouchableOpacity} from 'react-native-gesture-handler';
import {colors, spacing} from '../constants/appStyles';
import getAppConfig from '../config/appconfig';
import {getBannerAdPackages, getExecutiveAdsList} from '../api/advertisement';
import {screenDropdownList, statusList} from '../constants/variables';
import {Utils} from '../Components/Utils';
import {useUserInfo} from '../contexts/userInfo';
import Ionicons from 'react-native-vector-icons/Ionicons';

const AdvertisementListScreen = props => {
  const [advertisementPackagesList, setAdvertisementPackagesList] = useState(
    [],
  );

  const [advertisementList, setAdvertisementListData] = useState([]);

  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());

  const {user} = useUserInfo();
  const profile = user;
  const navigation = props?.navigation;

  const CashfreeAdsPaymentsServicesRef = useRef();

  const [isLoading, setIsLoading] = useState(false);
  const [isPackLoading, setIsPackLoading] = useState(true);

  const [searchInput, setSearchInput] = useState('');
  const [filteredAdvertisementList, setFilteredAdvertisementList] = useState(
    [],
  );
  const [refreshData, setRefreshData] = useState(false);
  const [payType, setPayType] = useState(1);
  const [amount, setAmount] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState('');
  const [packId, setPackId] = useState();

  const [paymentOrderInitDetails, setPaymentOrderInitDetails] = useState();

  console.log('usersList', advertisementList);

  useEffect(() => {
    init();
  }, [profile]);

  // Function to handle login

  useEffect(() => {
    // Update the filtered users whenever the search input changes
    filterUsers();
  }, [searchInput, advertisementList]);

  const filterUsers = () => {
    // Filter users based on the search input value
    const filtered = advertisementList.filter(user =>
      user?.user_name?.toLowerCase()?.includes(searchInput.toLowerCase()),
    );
    setFilteredAdvertisementList(filtered);
  };

  const onRefresh = () => {
    setRefreshData(true);
    init();
    setTimeout(() => {
      setRefreshData(false);
    }, 1000); // Refresh indicator will be visible for at least 1 second
  };

  const init = async () => {
    try {
      setIsLoading(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getExecutiveAdsList({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
      });
      console.log('User Data', res);
      if (res.status) {
        setAdvertisementListData(res?.data?.responseData);
      }
      console.log('User Data', res);
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setIsLoading(false);
    }
    // Implement your login logic here
  };

  const getAdvertisementPackages = async id => {
    try {
      setIsLoading(true);
      setModalVisible(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getBannerAdPackages({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
        paytype: payType,
        banner_id: id,
      });

      console.log('User Data', res);
      if (res.status) {
        setSelectedBanner(id);
        setAdvertisementPackagesList(res?.data?.responseData);
      }
      console.log('User Data', res);
    } catch (exception) {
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
    setTimeout(() => {
      CashfreeAdsPaymentsServicesRef.current?.startPayment();
      // setIsPackLoading(false);
    }, 500);
  };

  const onRenewPackage = item => {
    setIsPackLoading(true);
    setPayType(9);
    setPackId(item?.id);
    setAmount(item?.subscription_fee);
    setTimeout(() => {
      CashfreeAdsPaymentsServicesRef.current?.startPayment();
      setIsPackLoading(false);
    }, 500);
  };

  const renderUserItem = ({item}) => (
    <View style={styles.userItem}>
      <Image
        source={
          item?.banner_image
            ? {
                uri: `${getAppConfig().siteBaseUrl}/public/bannerads/${
                  item.banner_image
                }`,
              }
            : require('../assets/icon_images/userProfile.png')
        }
        style={styles.userImage}
      />
      <View style={styles.userInfo}>
        <View
          style={{
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
          }}>
          <Text style={styles.userName}>{item?.user_name}</Text>

          <Text style={styles.userName}>
            {screenDropdownList?.[item?.banner_page_id - 1]?.lable}
          </Text>
          <Text
            style={[
              styles.statusText,
              {
                color:
                  statusList[item?.status === 9 ? 3 : item?.status].textcolor,
              },
            ]}>
            {statusList[item?.status === 9 ? 3 : item?.status].lable}
          </Text>
          {item?.package_name ? (
            <Text
              style={[
                styles.statusText,
                {color: colors.white},
              ]}>{`Current Package:${item?.package_name}`}</Text>
          ) : null}
          {item?.expiry_date ? (
            <Text
              style={[
                styles.statusText,
                {color: colors.white},
              ]}>{`Expiried on:${item?.expiry_date}`}</Text>
          ) : null}
        </View>

        {statusList[2].value === item?.status ? (
          <Button
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.background3,
            }}
            onPress={() => getAdvertisementPackages(item?.id)}>
            <Text style={[styles.statusText, {color: colors.white}]}>
              Publish
            </Text>
          </Button>
        ) : null}

        {statusList[3].value === item?.status ? (
          <Button
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.background3,
            }}
            onPress={() => onRenewPackage(item)}>
            <Text style={[styles.statusText, {color: colors.white}]}>
              Renew
            </Text>
          </Button>
        ) : null}

        {/* {statusList[0].value === item?.status ? ( */}
        <Button
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: colors.background3,
          }}
          onPress={() =>
            navigation.navigate('AdBannerPostingScreen', {
              banner_id: item?.id,
              user_id: item?.publisher_id,
            })
          }>
          <Text style={[styles.statusText, {color: colors.white}]}>Edit</Text>
        </Button>
        {/* ) : null} */}
      </View>
    </View>
  );

  return (
    <View style={{flex: 1, backgroundColor: colors.background}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: spacing(10),
          backgroundColor: colors.background,
        }}>
        <TouchableOpacity
          onPress={() => {
            onPressTabNavigation(props?.navigation, 'PublisherTabs');
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>List Advertisement</Text>
      </View>
      {isLoading && <Loader />}
      <TextInput
        mode="outlined"
        style={styles.searchInput}
        placeholder="Search by username"
        value={searchInput}
        onChangeText={text => setSearchInput(text)}
      />

      {filteredAdvertisementList && filteredAdvertisementList.length > 0 ? (
        <FlatList
          data={filteredAdvertisementList}
          keyExtractor={item => item.id}
          renderItem={renderUserItem}
          style={styles.userList}
          refreshControl={
            <RefreshControl
              refreshing={refreshData}
              onRefresh={onRefresh}
              enabled={true}
            />
          }
        />
      ) : (
        <NoDataCard title={'No Advertisement Found'} />
      )}

      <Button
        mode="contained"
        onPress={() =>
          onPressTabNavigation(props.navigation, 'AdBannerPostingScreen', {
            screenName: 'AdBannerPostingScreen',
            isFromAds: true,
          })
        }
        style={[
          styles.addButton,
          {...Utils.backgroundColor(colors.background3)},
        ]}>
        Add Advertisement
      </Button>

      <SubscriptionPopup
        amount={amount}
        pay_type={payType}
        subscriptions={advertisementPackagesList}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        onPressPackage={item => onPayAmount(item)}
        isPackLoading={isPackLoading}
        setIsPackLoading={setIsPackLoading}
      />
      <RazorPayAds
        ref={CashfreeAdsPaymentsServicesRef}
        id={selectedBanner}
        name={profile?.name}
        mobile={profile?.mobile}
        transactionId={transactionId}
        amount={amount}
        mpin={profile?.mpin}
        pack_id={packId}
        payType={payType}
        onRequestClose={() => setModalVisible(false)}
        onSuccessPayment={() => init()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    padding: 10,
  },
  userImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.white,
    marginRight: 10,
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userName: {
    fontSize: 18,
    // fontWeight: 'bold',
    color: colors.white,
  },
  userList: {
    flex: 1,
  },
  addButton: {
    margin: 20,
  },
  statusText: {
    fontSize: 16,
    textAlign: 'center',
  },
  searchInput: {
    ...Utils.height(40),
    borderColor: colors.white,
    backgroundColor: colors.white,
    // borderWidth: 1,
    margin: 10,
    paddingHorizontal: 10,
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,
    fontWeight: '600',
  },
});

export default AdvertisementListScreen;
