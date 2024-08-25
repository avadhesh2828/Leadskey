import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';

import TextBox from '../Components/textBox';
import CountDown from 'react-native-countdown-component';

import {createAccount} from '../Services/RequestService';
import SmoothPinCodeInput from 'react-native-smooth-pincode-input';
import {sendMobileOTP} from '../Services/RequestService';
import {colors, spacing, statusColor} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import {
  deleteMyProperty,
  getProjectSubscriptionPacks,
  getRealestatePropertySubscriptionPacks,
  projectsPriceList,
  reprojectsPriceList,
  uploadComtact,
} from '../api/auth';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import PopupView from '../Components/popup';
import PacksDialog from '../Components/packsDialog';
import ConfirmationDialog from '../Components/confirmationDialog';

import DocumentPicker from 'react-native-document-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function MyPropertiesItem(props) {
  const [showDialog, setShowDialog] = React.useState(false);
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
        paddingHorizontal: 20,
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
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          mariginBottom: spacing(10),
        }}>
        <View style={{flex: 1}}>
          <Text
            style={[styles.hurryText, {fontSize: 14, color: colors.primary}]}>
            {item?.company_name}
          </Text>
          <Text style={[styles.hurryText, {fontSize: 16}]} numberOfLines={3}>
            {item?.project_name}
          </Text>
        </View>
        <TouchableOpacity
          disabled={item?.status !== 2 && item?.status !== 9}
          onPress={() =>
            item.status === 9
              ? renewSubscriptionOfPublisher(item)
              : publishProject(item)
          }>
          <TextBox
            style={{
              fontSize: spacing(14),
              fontWeight: 'bold',
              color:
                item.status === 9 || !item?.image1
                  ? '#f00'
                  : statusColor[item?.status],
            }}>
            {!item?.image1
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
        {/* <MaterialCommunityIcons
          color={colors.primary}
          name="share-variant"
          size={30}
        /> */}
        {item.status === 9 ? (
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
      </View>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          marginTop: spacing(10),
        }}>
        <Image
          style={{
            // flex: 1,
            width: '30%',
            height: spacing(100),

            // borderRadius: 25,
          }}
          resizeMode="cover"
          source={
            item?.image1
              ? {
                  uri: `https://myleadskey.com/public/image1/${item?.image1}`,
                }
              : require('../assets/icon_images/property1.png')
          }
        />
        <View
          style={{
            flex: 1.2,
            paddingLeft: 10,

            flexDirection: 'column',
          }}>
          <Text style={[styles.hurryText]} numberOfLines={3}>
            {'Location: ' + item?.city_name + ',' + item?.state_name}
          </Text>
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
        {item?.image1 ? (
          item.status !== 9 ? (
            <TouchableOpacity
              style={{
                borderRadius: spacing(15),
                borderColor: colors.white,
                borderWidth: 1,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingVertical: spacing(5),
                paddingHorizontal: spacing(10),
                width: 'auto',
              }}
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
              <Image
                source={require('../assets/icon_images/icon06.png')}
                style={{
                  width: spacing(24),
                  height: spacing(24),
                  tintColor: colors.white,
                }}
              />
              <Text
                style={[
                  {
                    fontSize: 14,
                    marginLeft: spacing(5),
                    color: colors.white,
                  },
                ]}
                numberOfLines={3}>
                {'Allow Agents'}
              </Text>
            </TouchableOpacity>
          ) : null
        ) : null}
        {item?.image1 ? (
          item.status !== 9 ? (
            <TouchableOpacity
              style={{
                borderRadius: spacing(15),
                borderColor: colors.white,
                borderWidth: 1,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingVertical: spacing(5),
                paddingHorizontal: spacing(10),
                width: 'auto',
              }}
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
                size={24}
                color={colors.white}
              />
              <Text
                style={[
                  {
                    fontSize: 14,
                    marginLeft: spacing(5),
                    color: colors.white,
                  },
                ]}
                numberOfLines={3}>
                {'More Settings'}
              </Text>
            </TouchableOpacity>
          ) : null
        ) : null}
        {!item?.image1 ? (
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
                source={require('../assets/icon_images/pencil.png')}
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
                source={require('../assets/icon_images/delete.png')}
              />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
      <ConfirmationDialog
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
      />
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
    // paddingVertical: 5,
    width: '90%',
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
