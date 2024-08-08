import React, {useState, useEffect, useRef} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';

import TextBox from '../../../Components/textBox';
import {colors, spacing, statusColor} from '../../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import {
  deleteMyProperty,
  getRealestatePropertySubscriptionPacks,
  uploadComtact,
} from '../../../api/auth';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import PacksDialog from '../../../Components/packsDialog';
import ConfirmationDialog from '../../../Components/confirmationDialog';

import DocumentPicker from 'react-native-document-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function MyProductsItem(props) {
  const [showDialog, setShowDialog] = React.useState(false);
  const [showShareProperty, setShowShareProperty] = useState(false);
  const [showDialog2, setShowDialog2] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmText, setConfirmText] = useState('OK');
  const [cancelText, setCancelText] = useState('Cancel');
  const [pay_type, setPay_type] = useState(1);
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);
  const [uploadPopup, setUploadPopup] = useState(false);
  const [packsPublisher, setPacksPublisher] = useState([]);
  const [visibleConfirmDelete, setVisibleConfirmDelete] = useState(false);
  //   const [item, setSelectedItem] = useState();

  const {
    item,
    navigation,
    filterList,
    index,
    phone,
    mpin,
    propertyId,
    callInit,
  } = props;
  {
    console.log('filterList,,,,,,,,,,,', item);
  }

  const onGetPacks = () => {
    setLoadingPacks(true);
    console.log('data are ', phone, mpin, filterList);

    getRealestatePropertySubscriptionPacks(
      phone,
      mpin,
      propertyId,
      item?.category_id,
      pay_type,
    )
      .then(data => {
        if (data.status === true) {
          console.log('packs value is ', data.responseData?.Packages);
          setPacks(data.responseData?.Packages);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingPacks(false);
      });
  };

  const onGetPacksPublisher = () => {
    setLoadingPacks(true);
    console.log('data are ', phone, mpin, propertyId, filterList?.isRealEstate);
    if (filterList?.isRealEstate === false) {
      getRealestatePropertySubscriptionPacks(
        phone,
        mpin,
        propertyId,
        item?.category_id,
        pay_type,
      )
        .then(data => {
          if (data.status === true) {
            console.log('packs value is', data.responseData?.packages);
            setPacksPublisher(data.responseData?.packages);
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          setLoadingPacks(false);
        });
    }
  };

  useEffect(() => {
    if (showDialog === true) {
      onGetPacksPublisher();
    }
  }, [showDialog]);

  useEffect(() => {
    if (showDialog === true) {
      onGetPacks();
    }
  }, [showDialog]);

  const assignTelecaller = item => {
    // setSelectedItem(item);
    if (item.status === 1 && item.paid_amount === 0) {
      // Upgrade subscription button funcality
      setPay_type(1);
      setMessage('To assign Telecaller \n Need to upgrade package');
      setCancelText('Not now');
      setConfirmText('Upgrade');
      setShowDialog2(true);
    } else if (item.status === 2) {
      // Publish button funcality
      setPay_type(1);
      setMessage('To assign Telecaller \n Need to Publish Project');
      setCancelText('Not now');
      setConfirmText('Publish');
      setShowDialog2(true);
    } else if (item.status === 9) {
      // Renew button funcality
      setPay_type(9);
      setMessage('To assign Telecaller \n Need to Renew Project');
      setCancelText('Not now');
      setConfirmText('Renew');
      setShowDialog2(true);
    } else if (
      item?.status === 1 &&
      item?.paid_amount > 0 &&
      item?.tele_budget === 0
    ) {
      setMessage('To assign Telecaller \n Need to add Budget');
      setCancelText('Not now');
      setConfirmText('Add Budget');
      setShowDialog2(true);
    } else if (item?.tele_budget === 0) {
      setMessage('To assign Telecaller \n Need to add Budget');
      setCancelText('Not now');
      setConfirmText('Add Budget');
      setShowDialog2(true);
    } else {
      navigation.navigate('TelecallerAssignProject', {item});
    }
  };

  const onUploadContacts = async item => {
    setUploadPopup(false);
    try {
      const file = await DocumentPicker.pick({
        copyTo: 'documentDirectory',
      });
      if (file[0]?.type === 'text/comma-separated-values') {
        console.log('file', file);
        const imageData = {
          uri: file[0]?.fileCopyUri,
          name: file[0]?.name,
          type: file[0]?.type,
        };
        let formData = new FormData();
        formData.append('csv_file', imageData);
        console.log('file', imageData);
        uploadComtact(
          {
            mobile: phone,
            mpin: mpin,
            property_id: item?.id,
            property_type: 're',
          },
          formData,
        ).then(res =>
          Toast.show({
            type: 'success',
            text1: 'Numbers Uploaded Successfully!',
          }),
        );
      } else {
        Toast.show({
          type: 'error',
          text1: 'Invalid File Type! Please Enter CSV File Type',
        });
      }
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        // The user canceled the document picker.
      } else {
        throw error;
      }
    }
  };

  const publishProject = item => {
    // setSelectedItem(item);
    console.log('publishProject', item);
    // Publish button funcality
    setPay_type(1);
    setMessage('Publish Project');
    setCancelText('Not now');
    setConfirmText('Publish');
    setShowDialog(true);
  };

  const renewSubscriptionOfPublisher = item => {
    // setSelectedItem(item);
    console.log('publishProject', item);
    // Publish button funcality
    setPay_type(9);
    setMessage('To Renew Subscription');
    setCancelText('Not now');
    setConfirmText('Renew');
    setShowDialog(true);
  };

  function editProperty(item, screen, data, filterListData) {
    console.log('onItemPress', item, screen, data);
    props.navigation.navigate(screen, {projectId: item});
  }

  const deleteProperties = () => {
    setLoadingPacks(true);
    console.log('data are ', phone, mpin, filterList);
    deleteMyProperty(phone, mpin, item?.id)
      .then(data => {
        if (data.status === true) {
          Toast.show({
            type: 'success',
            text1: 'Property Deleted successfully ',
          });
          setVisibleConfirmDelete(false);
          callInit();
        }
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Failed To delete property',
        });
        console.log(er);
      })
      .finally(() => {
        setLoadingPacks(false);
      });
  };

  return (
    <View
      style={{
        flex: 1,
        paddingVertical: 20,
        paddingHorizontal: 10,
        marginHorizontal: 20,
        backgroundColor: colors.background2,
        marginVertical: 10,
        shadowColor: colors.black,
        shadowOffset: {width: 3, height: 3},
        shadowOpacity: 0.2,
        shadowRadius: 2,
      }}>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
        }}>
        <Image
          style={{
            flex: 1,
            width: '40%',
            height: 150,
            // borderRadius: 25,
          }}
          resizeMode="cover"
          source={
            item?.image1
              ? {
                  uri: `https://myleadskey.com/public/products/image1/${item?.image1}`,
                }
              : require('../../../assets/icon_images/property1.png')
          }
        />
        <View
          style={{
            flex: 1.2,
            paddingLeft: 10,

            flexDirection: 'column',
          }}>
          <Text style={[styles.hurryText, {fontSize: 16}]} numberOfLines={3}>
            {item?.product_name}
          </Text>
          <Text style={[styles.hurryText, {fontSize: 14}]}>
            {item?.category_name}
          </Text>
          <Text style={[styles.hurryText, {fontSize: 14}]}>
            {item?.supplier_name}
          </Text>

          <Text style={[styles.hurryText]} numberOfLines={3}>
            {'Location: ' + item?.city_name + ',' + item?.state_name}
          </Text>
          <Text style={[styles.hurryText]} numberOfLines={3}>
            {`* ${item?.sande_budget ? 'Available' : 'Minimum'} Budget:- ₹${
              item?.sande_budget
            }`}
          </Text>
          <Text style={[styles.hurryText]} numberOfLines={3}>
            {`Minimum Bidding:- ₹${item?.sande_bidding}`}
          </Text>
          <TouchableOpacity
            disabled={item?.status !== 2 && item?.status !== 9}
            onPress={() =>
              item.status === 9
                ? renewSubscriptionOfPublisher(item)
                : publishProject(item)
            }>
            <TextBox
              style={{
                marginVertical: spacing(10),
                fontSize: spacing(18),
                fontWeight: 'bold',
                color:
                  item.status === 9 || !item?.pincode
                    ? '#f00'
                    : statusColor[item?.status],
              }}>
              {!item?.pincode
                ? 'Incomplete'
                : item.status === 0
                ? 'Under Verification'
                : item.status === 1
                ? 'Published'
                : item.status === 2
                ? 'Publish'
                : item.status === 3
                ? 'Waiting to be published'
                : item.status === 4
                ? 'Cancelled'
                : item.status === 9
                ? 'Expired'
                : null}
            </TextBox>
          </TouchableOpacity>
        </View>
      </View>

      <View
        style={{
          flex: 1,
          marginTop: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        {/* <MaterialCommunityIcons
          color={colors.primary}
          name="share-variant"
          size={30}
        /> */}

        {/* {item.status === 9 ? (
          <View style={styles.rowComponenet}>
            <TouchableOpacity
              onPress={() => renewSubscriptionOfPublisher(item)}
              style={{
                backgroundColor: colors.background3,
                paddingHorizontal: spacing(20),
                paddingVertical: spacing(10),
                borderRadius: spacing(10),
              }}>
              <TextBox
                style={{
                  fontSize: spacing(16),
                  fontWeight: 'bold',
                  color: 'white',
                }}>
                {'Renew'}
              </TextBox>
            </TouchableOpacity>
          </View>
        ) : null}

        {item?.pincode ? (
          item.status !== 9 ? (
            <TouchableOpacity
              onPress={() => {
                props.navigation.navigate('MyPropertiesSetting', {
                  item: item,
                  index: index,
                  navigation: props.navigation,
                  filterList: filterList[index],
                  propertyId: propertyId,
                  phone: phone,
                  mpin: mpin,
                });
              }}>
              <Ionicons
                name="settings-outline"
                size={30}
                color={colors.white}
              />
            </TouchableOpacity>
          ) : null
        ) : null}
        {!item?.pincode ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-end',
              alignItems: 'flex-end',
            }}>
            <TouchableOpacity
              onPress={() =>
                editProperty(item?.id, item?.property_type, item, filterList)
              }>
              <Image
                style={{
                  width: spacing(35),
                  height: spacing(35),
                  marginRight: spacing(20),
                  // borderRadius: 25,
                }}
                resizeMode="contain"
                source={require('../../../assets/icon_images/pencil.png')}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setVisibleConfirmDelete(true)}>
              <Image
                style={{
                  width: spacing(35),
                  height: spacing(35),
                  marginRight: spacing(10),
                  // borderRadius: 25,
                }}
                resizeMode="contain"
                source={require('../../../assets/icon_images/delete.png')}
              />
            </TouchableOpacity>
          </View>
        ) : null} */}
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            borderRadius: 5,
            // width: '23%',
            height: 40,
            alignContent: 'center',
            justifyContent: 'center',
            paddingHorizontal: spacing(8),
          }}>
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() =>
              props.navigation.navigate('AddBudget', {
                item: item,
                screenName: 'products',
                title: item?.product_name,
              })
            }>
            <TextBox
              style={{
                color: '#fff',
                fontWeight: 'bold',
                fontSize: 14,
                textAlign: 'center',
              }}>
              {item?.sande_budget ? 'Add More' : 'Add to Share'}
            </TextBox>
          </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            borderRadius: 5,
            // width: '23%',
            height: 40,
            alignContent: 'center',
            justifyContent: 'center',
            paddingHorizontal: spacing(8),
          }}>
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() =>
              props.navigation.navigate('SharingsDetailsPublisher', {
                id: item?.id,
                screenName: 'products',
                title: item?.product_name,
              })
            }>
            <TextBox
              style={{
                color: '#fff',
                fontWeight: 'bold',
                fontSize: 14,
                textAlign: 'center',
              }}>
              Show Sharings
            </TextBox>
          </TouchableOpacity>
        </LinearGradient>
      </View>
      {/* <ConfirmationDialog
        visible={visibleConfirmDelete}
        confirmText={'Yes'}
        cancelText={'No'}
        // hideCancel={true}
        onRequestClose={() => setVisibleConfirmDelete(false)}
        title={'Do you want to delete this property'}
        // "Are you sure to reject this telecaller "
        onConfirm={() => {
          deleteProperties();
        }}
        onCancel={() => setVisibleConfirmDelete(false)}
      /> */}
      <PacksDialog
        visible={showDialog}
        onRequestClose={() => setShowDialog(false)}
        confirmText="Close"
        hideCancel={true}
        title={'Select Package'}
        refetchData={item}
        pr_id={item?.id}
        cat_id={item?.category_id}
        loadingPacks={loadingPacks}
        packs={packs}
        pay_type={pay_type}
        isRealEstate={true}
        // setShowDialog={setShowDialog}
        onConfirm={() => {
          setShowDialog(false);
        }}
        navigation={props.navigation}
      />
    </View>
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
});
