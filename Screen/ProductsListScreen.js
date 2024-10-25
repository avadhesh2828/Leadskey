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
import AppHeader from '../Components/Header';
import {Utils} from '../Components/Utils';
import NoDataCard from '../Components/NoDataCard';
import Loader from '../Components/loader';

import config from '../config/appconfig';

import SubscriptionPopup from '../Components/SubscriptionPopup';

import {v4 as uuidv4} from 'uuid';

import onPressTabNavigation from '../util/navigation';
import {
  getProductsDetails,
  getProductsPackagesList,
  updateZeroProductsPayment,
} from '../api/products';
import RazorPayProducts from '../Services/razorPayProducts';
import {colors, spacing} from '../constants/appStyles';
import {useUserInfo} from '../contexts/userInfo';
import {statusList} from '../constants/variables';
import {TouchableOpacity} from 'react-native-gesture-handler';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import ConfirmationDialog from '../Components/confirmationDialog';
import {deleteMyProduct} from '../api/auth';

const ProductsListScreen = props => {
  const [productsList, setProductsListData] = useState([]);
  const [productsPackagesList, setProductsPackagesList] = useState({});
  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());

  const {user} = useUserInfo();
  const profile = user;

  const CashfreeAdsPaymentsProductsRef = useRef();

  const [isLoading, setIsLoading] = useState(false);
  const [isPackLoading, setIsPackLoading] = useState(true);

  const [searchInput, setSearchInput] = useState('');
  const [filteredProductsList, setFilteredProductsList] = useState([]);
  const [payType, setPayType] = useState(1);
  const [amount, setAmount] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [packId, setPackId] = useState();
  const [showPropertyDialog, setShowPropertyDialog] = useState(false);

  const [paymentOrderInitDetails, setPaymentOrderInitDetails] = useState();

  console.log('usersList', props.navigation);

  useEffect(() => {
    init();
    // dispatch(setServiceDetailsData({}));
  }, [profile]);

  // Function to handle login

  useEffect(() => {
    // Update the filtered users whenever the search input changes
    filterUsers();
  }, [searchInput, productsList]);

  useEffect(() => {
    // Update the filtered users whenever the search input changes
    filterUsers();
  }, [productsList]);

  const filterUsers = () => {
    // Filter users based on the search input value
    const filtered = productsList?.filter(user =>
      user?.product_name?.toLowerCase()?.includes(searchInput.toLowerCase()),
    );
    setFilteredProductsList(filtered);
  };

  const init = async () => {
    try {
      setIsLoading(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getProductsDetails({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
      });
      console.log('User Data', res?.data?.responseData?.products);
      if (res?.data?.status) {
        setProductsListData(res?.data?.responseData?.products);
      }
      console.log('User Data', res);
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setIsLoading(false);
    }
    // Implement your login logic here
  };

  const getProductsPackages = async (id, categoryId) => {
    try {
      setIsLoading(true);
      setModalVisible(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getProductsPackagesList({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
        pay_type: payType,
        product_id: id,
        category_id: categoryId,
      });

      console.log('User Data', res);
      if (res.status) {
        setSelectedProducts(id);
        setSelectedCategory(categoryId);
        setProductsPackagesList(res?.data?.responseData);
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
    if (item?.subscription_fee === 0) {
      return zeroPaySubscription(item?.id);
    }
    setTimeout(() => {
      CashfreeAdsPaymentsProductsRef.current?.startPayment();
      setIsPackLoading(false);
    }, 500);
  };

  const onRenewPackage = item => {
    setIsPackLoading(true);
    setPayType(9);
    setPackId(item?.id);
    setAmount(item?.subscription_fee);
    setTimeout(() => {
      CashfreeAdsPaymentsProductsRef.current?.startPayment();
      setIsPackLoading(false);
    }, 500);
  };

  const zeroPaySubscription = async packId => {
    try {
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});

      let res = await updateZeroProductsPayment({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
        product_id: selectedProducts,
        pack_id: packId,
      });
      setModalVisible(false);
      // onRequestClose();
      // onSuccessPayment();
      Toast.show({
        type: 'success',
        text1: 'Payment Success',
      });
      init();
      console.log('User Data', res);
    } catch (exception) {
      console.log('zeroPaySubscription', exception);
      // onRequestClose();
      Toast.show({
        type: 'error',
        text1: res.message,
      });
    } // Implement your login logic here
  };

  const deleteProducts = item => {
    setIsLoading(true);
    deleteMyProduct(profile?.mobile, profile?.mpin, item?.id)
      .then(data => {
        if (data.status === true) {
          Toast.show({
            type: 'success',
            text1: 'Product Deleted successfully ',
          });
          setShowPropertyDialog(false);
          init();
        }
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Failed To delete product',
        });
        console.log(er);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const renderProductItem = ({item}) => (
    <View style={styles.userItem}>
      <Image
        source={
          item?.image1
            ? {
                uri: `${config().siteBaseUrl}/public/products/image1/${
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
          <Text style={styles.userName}>{item?.product_name}</Text>
          <Text style={styles.userName}>{item?.supplier_name}</Text>
          <Text style={styles.userName}>{item?.category_name}</Text>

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
              }}
              onPress={() => getProductsPackages(item?.id, item?.category_id)}>
              <Text style={[styles.statusText, {color: colors.white}]}>
                Publish
              </Text>
            </Button>
          ) : null}

          <Button
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.background3,
            }}
            onPress={() => deleteProducts(item)}>
            <Text style={[styles.statusText, {color: colors.white}]}>
              Delete
            </Text>
          </Button>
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

          {statusList[0].value === item?.status ||
          statusList[2].value == item?.status ? (
            <Button
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: colors.background3,
              }}
              onPress={() => {
                // dispatch(setServiceDetailsData({}));
                onPressTabNavigation(props.navigation, 'AddProducts', {
                  product_id: item?.id,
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
        visible={showPropertyDialog}
        confirmText="Complete"
        cancelText="Delete"
        onRequestClose={() => setShowPropertyDialog(false)}
        title="One product pending. complete that or delete to add new one"
        onCancel={() => {
          deleteProducts(
            filteredProductsList[filteredProductsList?.length - 1]?.id,
          );
        }}
        onConfirm={() => {
          onPressTabNavigation(props.navigation, 'AddProducts', {
            product_id:
              filteredProductsList[filteredProductsList?.length - 1]?.id,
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
            onPressTabNavigation(props.navigation, 'PublisherTabs');
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>Product List</Text>
      </View>
      {isLoading && <Loader />}
      <TextInput
        mode="outlined"
        style={styles.searchInput}
        placeholder="Search by product name"
        value={searchInput}
        onChangeText={text => setSearchInput(text)}
      />
      <ScrollView>
        {filteredProductsList && filteredProductsList.length > 0 ? (
          <FlatList
            data={filteredProductsList}
            keyExtractor={item => item.id}
            renderItem={renderProductItem}
            style={styles.userList}
          />
        ) : (
          <NoDataCard title={'No Products Found'} />
        )}
      </ScrollView>
      <Button
        mode="contained"
        onPress={() =>
          filteredProductsList.length > 0 &&
          !filteredProductsList[filteredProductsList?.length - 1]?.image1
            ? setShowPropertyDialog(true)
            : onPressTabNavigation(props.navigation, 'AddProducts', {
                screenName: 'AddProductsScreen',
                isFromProducts: true,
              })
        }
        style={[
          styles.addButton,
          {...Utils.backgroundColor(colors.background3)},
        ]}>
        Add Products
      </Button>
      <SubscriptionPopup
        amount={amount}
        pay_type={payType}
        subscriptions={productsPackagesList?.Packages}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        onPressPackage={item => onPayAmount(item)}
        isPackLoading={isPackLoading}
        setIsPackLoading={setIsPackLoading}
        isMessage={
          productsPackagesList?.max_free_posts ===
          productsPackagesList?.total_posts
            ? '* Total free post product limit exceeded'
            : ''
        }
      />

      <RazorPayProducts
        ref={CashfreeAdsPaymentsProductsRef}
        id={selectedProducts}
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

export default ProductsListScreen;
