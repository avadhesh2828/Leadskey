import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Pressable,
} from 'react-native';

import TextBox from '../../../Components/textBox';
import {colors, spacing, statusColor} from '../../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import {
  deleteMyProperty,
  getRealestatePropertySubscriptionPacks,
  updateShareAndEarnLink,
  uploadComtact,
} from '../../../api/auth';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import PacksDialog from '../../../Components/packsDialog';
import ConfirmationDialog from '../../../Components/confirmationDialog';

import DocumentPicker from 'react-native-document-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MCIcon from 'react-native-vector-icons/MaterialIcons';
import RadioButtonGroups from '../../../Components/radioButtonGroups';
const options = [
  {title: 'Default link', value: '1'},
  {title: 'Own link', value: '2'},
];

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
  const [shareOption, setShareOption] = useState('1');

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

  const updateShareLink = value => {
    setLoadingPacks(true);
    setShareOption(value);

    updateShareAndEarnLink({
      mobile: phone,
      mpin: mpin,
      product_id: item?.id,
      share_link: value,
    })
      .then(data => {
        if (data.status === true) {
          console.log('updateShareAndEarnLink ', data);
          // setPacks(data.responseData?.Packages);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingPacks(false);
      });
  };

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
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View>
          {/* <Text style={[styles.hurryText, {fontSize: 12}]}>
            {item?.company_name}
          </Text> */}
          <Text style={[styles.hurryText]} numberOfLines={3}>
            {item?.product_name}
          </Text>

          {/* <Text
            style={[styles.hurryText, {marginBottom: spacing(10)}]}
            numberOfLines={3}>
            {item?.city_name + ',' + item?.state_name}
          </Text> */}
        </View>

        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TextBox
            style={{
              fontSize: 16,

              color: colors.white,
            }}>
            Sharings:
          </TextBox>
          <TextBox style={styles.priceText}>{item?.earnings}</TextBox>

          <Pressable
            onPress={() =>
              props.navigation.navigate('SharingsDetailsUser', {
                id: item?.id,
                screenName: 'products',
                title: item?.product_name,
              })
            }>
            <MCIcon name="arrow-right" size={50} color={colors.green} />
          </Pressable>
        </View>
      </View>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
        }}>
        <Image
          style={{
            // flex: 1,
            width: '50%',
            height: 150,
            borderRadius: 5,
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
        <View style={{paddingLeft: spacing(10)}}>
          <Text style={[styles.hurryText, {fontSize: 14}]}>
            {item?.supplier_name}
          </Text>
          <Text style={[styles.hurryText, {fontSize: 14}]}>
            {item?.category_name}
          </Text>
          <Text style={[styles.hurryText, {fontSize: 14}]}>
            {'Budget:-' + item?.sande_budget}
          </Text>
          <Text style={[styles.hurryText, {fontSize: 14}]}>
            {'Bidding:-' + item?.sande_bidding}
          </Text>
          <View
            style={{
              flex: 1,
              marginTop: 10,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            {/* <Text style={[styles.hurryText, {fontSize: 14}]}> {``}</Text> */}
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{
                borderRadius: 15,
                // width: '23%',
                height: 30,
                alignContent: 'center',
                justifyContent: 'center',
                paddingHorizontal: spacing(8),
              }}>
              <TouchableOpacity
                style={
                  {
                    // width: 'auto',
                    // borderRadius: 5,
                    // alignItems: 'center',
                    // justifyContent: 'center',
                    // backgroundColor: colors.primary,
                  }
                }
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
                  Credits / Bid
                </TextBox>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
        {/* <View
          style={{
            paddingTop: 10,
            // backgroundColor: 'blue',
            width: '95%',
            justifyContent: 'center',
            alignItems: 'center',
          }}> */}

        {/* </View> */}
      </View>
      <RadioButtonGroups
        title={''}
        options={options}
        selected={shareOption}
        setSelected={updateShareLink}
      />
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
    fontSize: 20,
    color: colors.white,

    fontWeight: '500',
    paddingVertical: 5,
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
