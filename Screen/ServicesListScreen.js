// screens/UserListScreen.js
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {Button, TextInput} from 'react-native-paper';
import AppHeader from '../Components/Header';
import NoDataCard from '../Components/NoDataCard';
import Loader from '../Components/loader';

import config from '../config/appconfig';

import {v4 as uuidv4} from 'uuid';

import onPressTabNavigation from '../util/navigation';

import {
  deleteMyProduct,
  deleteMyService,
  getServicesDetails,
  getServicesPackagesList,
} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import {statusList} from '../constants/variables';
import RazorPayServices from '../Services/razorPayServices';
import {colors, spacing} from '../constants/appStyles';
import {Utils} from '../Components/Utils';
import PacksDialog from '../Components/packsDialog';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SubscriptionPopup from '../Components/SubscriptionPopup';
import ConfirmationDialog from '../Components/confirmationDialog';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

const ServicesListScreen = ({navigation}) => {
  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());

  const {user} = useUserInfo();
  const profile = user;

  const CashfreeAdsPaymentsServicesRef = useRef();

  const [isLoading, setIsLoading] = useState(false);
  const [isPackLoading, setIsPackLoading] = useState(true);

  const [searchInput, setSearchInput] = useState('');
  const [filteredServicesList, setFilteredServicesList] = useState([]);
  const [payType, setPayType] = useState(1);
  const [amount, setAmount] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedServices, setSelectedServices] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [packId, setPackId] = useState();
  const [servicesPackagesList, setServicesPackagesList] = useState([]);
  const [servicesList, setServicesListData] = useState([]);
  const [paymentOrderInitDetails, setPaymentOrderInitDetails] = useState();
  const [showServiceyDialog, setShowServiceDialog] = useState(false);

  useEffect(() => {
    init();
    // dispatch(setServiceDetailsData({}));
  }, [profile]);

  // Function to handle login

  useEffect(() => {
    // Update the filtered users whenever the search input changes
    filterUsers();
  }, [searchInput, servicesList]);

  const filterUsers = () => {
    // Filter users based on the search input value
    const filtered = servicesList?.filter(user =>
      user?.user_name?.toLowerCase()?.includes(searchInput.toLowerCase()),
    );
    setFilteredServicesList(filtered);
  };

  const init = async () => {
    try {
      setIsLoading(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getServicesDetails({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
      });
      console.log('User Data', res);
      if (res.status) {
        setServicesListData(res?.data?.responseData?.service);
      }
      console.log('User Data', res);
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setIsLoading(false);
    }
    // Implement your login logic here
  };

  const getServicesPackages = async (id, categoryId) => {
    try {
      setIsLoading(true);
      setModalVisible(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getServicesPackagesList({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
        pay_type: payType,
        service_id: id,
        category_id: categoryId,
      });

      console.log('User Data', res);
      if (res.status) {
        setSelectedServices(id);
        setSelectedCategory(categoryId);
        setServicesPackagesList(res?.data?.responseData?.Packages);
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
      setIsPackLoading(false);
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

  const deleteService = item => {
    setIsLoading(true);
    deleteMyService(profile?.mobile, profile?.mpin, item?.id)
      .then(data => {
        if (data.status === true) {
          Toast.show({
            type: 'success',
            text1: 'Service Deleted successfully ',
          });
          setShowServiceDialog(false);
          init();
        }
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Failed To delete service',
        });
        console.log(er);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const renderUserItem = ({item}) => (
    <View style={styles.userItem}>
      <Image
        source={
          item?.image1
            ? {
                uri: `${config().siteBaseUrl}/public/services/image1/${
                  item.image1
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
          <Text style={styles.userName}>{item?.service_name}</Text>
          <Text style={styles.userName}>{item?.user_name}</Text>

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
        <View>
          {statusList[2].value === item?.status ? (
            <Button
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: colors.background3,
                marginTop: spacing(10),
              }}
              onPress={() => getServicesPackages(item?.id, item?.category_id)}>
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
                marginTop: spacing(10),
              }}
              onPress={() => onRenewPackage(item)}>
              <Text style={[styles.statusText, {color: colors.white}]}>
                Renew
              </Text>
            </Button>
          ) : null}
          <Button
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.background3,
              marginTop: spacing(10),
            }}
            onPress={() => deleteService(item)}>
            <Text style={[styles.statusText, {color: colors.white}]}>
              Delete
            </Text>
          </Button>
          {statusList[0].value === item?.status ||
          statusList[2].value == item?.status ? (
            <Button
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: colors.background3,
                marginTop: spacing(10),
              }}
              onPress={() => {
                // dispatch(setServiceDetailsData({}));
                onPressTabNavigation(navigation, 'AddServices', {
                  service_id: item?.id,
                });
              }}>
              <Text style={[styles.statusText, {color: colors.white}]}>
                Edit
              </Text>
            </Button>
          ) : null}
        </View>
      </View>
      <ConfirmationDialog
        visible={showServiceyDialog}
        confirmText="Complete"
        cancelText="Delete"
        onRequestClose={() => setShowServiceDialog(false)}
        title="One service pending. complete that or delete to add new one"
        onCancel={() => {
          deleteService(
            filteredServicesList[filteredServicesList?.length - 1]?.id,
          );
        }}
        onConfirm={() => {
          onPressTabNavigation(navigation, 'AddServices', {
            service_id:
              filteredServicesList[filteredServicesList?.length - 1]?.id,
          });
        }}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: spacing(10),
        }}>
        <TouchableOpacity
          onPress={() => {
            onPressTabNavigation(navigation, 'PublisherTabs');
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>Service List</Text>
      </View>

      {isLoading && <Loader />}
      <TextInput
        mode="outlined"
        style={styles.searchInput}
        placeholder="Search by service name"
        value={searchInput}
        onChangeText={text => setSearchInput(text)}
      />
      <ScrollView>
        {filteredServicesList && filteredServicesList.length > 0 ? (
          <FlatList
            data={filteredServicesList}
            keyExtractor={item => item.id}
            renderItem={renderUserItem}
            style={styles.userList}
          />
        ) : (
          <NoDataCard title={'No Services Found'} />
        )}
      </ScrollView>
      <Button
        mode="contained"
        onPress={() => {
          filteredServicesList.length > 0 &&
          !filteredServicesList[filteredServicesList?.length - 1]?.image1
            ? setShowServiceDialog(true)
            : navigation.navigate('AddServices', {
                screenName: 'AddServices',
                isFromServices: true,
              });
        }}
        style={[
          styles.addButton,
          {...Utils.backgroundColor(colors.background3)},
        ]}>
        Add Services
      </Button>
      <SubscriptionPopup
        amount={amount}
        pay_type={payType}
        subscriptions={servicesPackagesList}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        onPressPackage={item => onPayAmount(item)}
        isPackLoading={isPackLoading}
        setIsPackLoading={setIsPackLoading}
      />
      <RazorPayServices
        ref={CashfreeAdsPaymentsServicesRef}
        id={selectedServices}
        categoryId={selectedCategory}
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
    backgroundColor: colors.background,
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
    borderColor: colors.background,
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
    borderColor: colors.background,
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

export default ServicesListScreen;
