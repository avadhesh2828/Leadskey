import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Switch,
} from 'react-native';

import TextBox from '../Components/textBox';

import {colors, spacing, statusColor} from '../constants/appStyles';
import {
  activeInactiveProperty,
  allowBroker,
  deleteMyProperty,
  getRealestatePropertySubscriptionPacks,
  uploadComtact,
} from '../api/auth';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import PopupView from '../Components/popup';
import PacksDialog from '../Components/packsDialog';
import ConfirmationDialog from '../Components/confirmationDialog';
import DocumentPicker from 'react-native-document-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Loader from '../Components/loader';
import LinearGradient from 'react-native-linear-gradient';

export default function MyPropertiesSetting(props) {
  const [showDialog, setShowDialog] = React.useState(false);
  const [showDialog2, setShowDialog2] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmText, setConfirmText] = useState('OK');
  const [cancelText, setCancelText] = useState('Cancel');
  const [pay_type, setPay_type] = useState(item?.status === 9 ? 9 : 1);
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);
  const [uploadPopup, setUploadPopup] = useState(false);
  const [packsPublisher, setPacksPublisher] = useState([]);
  const [amount, setAmount] = useState('');
  //   const [item, setSelectedItem] = useState();
  const [isEnabled, setIsEnabled] = useState(true);
  const [isEnabledBroker, setIsEnabledBroker] = useState(false);
  const [visibleConfirmDelete, setVisibleConfirmDelete] = useState(false);

  const {item, navigation, filterList, index, phone, mpin, propertyId} =
    props?.navigation?.state?.params;

  const toggleSwitch = data => {
    setIsEnabled(previousState => !previousState);
    console.log('data', data);
    if (isEnabled) {
      activeInactiveProperty(phone, mpin, data?.id, 1);
    }
  };

  const toggleSwitchBroker = () =>
    setIsEnabledBroker(previousState => !previousState);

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
    console.log('item', item);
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
      props.navigation.navigate('TelecallerAssignProject', {item});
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

  const allowBrokerToSaleProperties = () => {
    setLoadingPacks(true);
    console.log('data are ', phone, mpin, filterList);
    allowBroker({
      mobile: phone,
      mpin: mpin,
      property_id: item?.id,
      broker_comm: amount,
    })
      .then(data => {
        if (data.status === true) {
          Toast.show({
            type: 'success',
            text1: 'Allow Brokers successfully ',
          });
        }
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Failed To Allow Brokers',
        });
        console.log(er);
      })
      .finally(() => {
        setLoadingPacks(false);
      });
  };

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
          props.navigation.navigate('PublisherTabs');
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

  return loadingPacks ? (
    <View
      style={{
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        backgroundColor: colors.background,
      }}>
      <Loader large />
    </View>
  ) : (
    <LinearGradient
      start={{x: 0, y: 0}}
      end={{x: 0, y: 1}}
      colors={['#374158', '#272339', '#374158']}
      style={{
        flex: 5,
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      {/* <HeaderBackButton {...props} title={'My Properties'} /> */}
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
            padding: 20,
            backgroundColor: colors.background,
          }}>
          <TouchableOpacity
            onPress={() => {
              props.navigation.goBack();
            }}>
            <Ionicons
              name="chevron-back-outline"
              size={30}
              color={colors.white}
            />
          </TouchableOpacity>
          <Text
            style={[
              styles.realstateText,
              {
                textAlign: 'center',
                fontSize: spacing(22),
                marginTop: spacing(5),
                fontWeight: '500',
              },
            ]}>
            {item?.project_name}
          </Text>
        </View>
        <View
          style={{
            flex: 1,
            marginHorizontal: 20,
            marginVertical: 10,
          }}>
          <View style={styles.rowComponenet}>
            <View>
              <Text style={[styles.realstateText]}>{'Status'}</Text>
              <Text style={[styles.subTitle]}>
                {'Check the status to make live'}
              </Text>
            </View>
            <TextBox
              style={{
                fontSize: spacing(14),
                fontWeight: 'bold',
                color: item.status === 9 ? '#f00' : statusColor[item?.status],
                marginRight: spacing(15),
              }}>
              {item.status === 0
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
          </View>
          {item.status === 2 || item.status === 9 ? (
            <View style={styles.rowComponenet}>
              <Text style={[styles.realstateText, {textAlign: 'center'}]}>
                {'Action'}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  item.status === 2
                    ? publishProject(item)
                    : renewSubscriptionOfPublisher(item)
                }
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
                  {item.status === 2 ? 'Publish' : 'Renew'}
                </TextBox>
              </TouchableOpacity>
            </View>
          ) : null}

          <View style={styles.rowComponenet}>
            <View>
              <Text style={[styles.realstateText]}>{'Upload Contacts'}</Text>
              <Text style={[styles.subTitle]}>
                {'Add contacts to assign telecaller'}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setUploadPopup(true)}
              disabled={!(item.status == 2 || item.status == 1)}>
              <Image
                style={{
                  width: spacing(40),
                  height: spacing(40),

                  tintColor: colors.primary,

                  // borderRadius: 25,
                  // tintColor: 'skyblue',
                  marginRight: spacing(20),
                }}
                resizeMode="contain"
                source={require('../assets/icon_images/contacts.png')}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.rowComponenet}>
            <View>
              <Text style={[styles.realstateText]}>
                {'Telemarketing Budget'}
              </Text>
              <Text style={[styles.subTitle]}>
                {'Add Budget to start telemarketing'}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                if (item.status === 1 && item.paid_amount === 0) {
                  // Upgrade subscription button funcality
                  setPay_type(1);
                  setMessage('To add Budget \n Need to upgrade package');
                  setCancelText('Not now');
                  setConfirmText('Upgrade');
                  setShowDialog2(true);
                } else if (item.status === 2) {
                  // Publish button funcality
                  setPay_type(1);
                  setMessage('To add Budget \n Need to Publish Project');
                  setCancelText('Not now');
                  setConfirmText('Publish');
                  setShowDialog2(true);
                } else if (item.status === 9) {
                  // Renew button funcality
                  setPay_type(9);
                  setMessage('To add Budget \n Need to Renew Project');
                  setCancelText('Not now');
                  setConfirmText('Renew');
                  setShowDialog2(true);
                } else {
                  props.navigation.navigate('TelemarketingBudget', {
                    item,
                    filterList,
                    isPublished: true,
                  });
                }
              }}
              disabled={!(item.status == 2 || item.status == 1)}>
              <Image
                style={{
                  width: spacing(35),
                  height: spacing(35),
                  tintColor: colors.primary,
                  // borderRadius: 25,
                  marginRight: spacing(20),
                }}
                resizeMode="contain"
                source={require('../assets/icon_images/budget.png')}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.rowComponenet}>
            <View>
              <Text style={[styles.realstateText]}>{'Assign Telecaller'}</Text>
              <Text style={[styles.subTitle]}>
                {'Assign telecaller to start telemarketing'}
              </Text>
            </View>
            <TouchableOpacity
              disabled={!(item.status == 2 || item.status == 1)}
              onPress={() => assignTelecaller(item)}>
              <Image
                style={{
                  width: spacing(35),
                  height: spacing(35),
                  marginRight: spacing(20),
                  tintColor: colors.primary,
                }}
                resizeMode="contain"
                source={require('../assets/icon_images/assign_TC.png')}
              />
            </TouchableOpacity>
          </View>
          {item.status !== 1 ? (
            <View style={styles.rowComponenet}>
              <View>
                <Text style={[styles.realstateText]}>{'Edit Property'}</Text>
                <Text style={[styles.subTitle]}>
                  {'Edit property to update feature'}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() =>
                  editProperty(item?.id, item?.property_type, item, filterList)
                }>
                <Image
                  style={{
                    width: spacing(30),
                    height: spacing(30),
                    marginRight: spacing(20),
                    tintColor: colors.primary,
                  }}
                  resizeMode="contain"
                  source={require('../assets/icon_images/edit.png')}
                />
              </TouchableOpacity>
            </View>
          ) : null}
          <View style={styles.rowComponenet}>
            <View>
              <Text style={[styles.realstateText]}> {'Allow Agents'}</Text>
              <Text style={[styles.subTitle]}>
                {'All agent to sale property'}
              </Text>
            </View>
            <Switch
              trackColor={{false: '#767577', true: '#1ab394'}}
              thumbColor={'#ffffff'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleSwitchBroker}
              value={isEnabledBroker}
            />
          </View>
          {isEnabledBroker ? (
            <View style={styles.brokerComissionCompo}>
              <TouchableOpacity onPress={() => allowBrokerToSaleProperties()}>
                <Image
                  style={{
                    width: spacing(35),
                    height: spacing(35),
                    marginHorizontal: spacing(20),
                    marginTop: spacing(5),
                    tintColor: colors.primary,
                  }}
                  resizeMode="contain"
                  source={require('../assets/icon_images/icon15.png')}
                />
              </TouchableOpacity>
              <TextInput
                selectionColor={colors.primary}
                placeholder="Amount"
                keyboardType="number-pad"
                placeholderTextColor={colors.white}
                maxLength={3}
                style={{
                  paddingVertical: 5,
                  paddingHorizontal: 15,
                  borderRadius: 5,
                  fontSize: 16,
                  borderWidth: 1,
                  borderColor: colors.primary,
                  color: colors.white,
                  backgroundColor: colors.background2,
                  width: '25%',
                  marginLeft: spacing(10),
                }}
                onChangeText={text => {
                  setAmount(text);
                }}
                value={amount}
              />
              <Text style={[styles.realstateText, {alignSelf: 'center'}]}>
                {'Agent Comission'}
              </Text>
            </View>
          ) : null}
          <View style={styles.rowComponenet}>
            <View>
              <Text style={[styles.realstateText]}>
                {' '}
                {'Add to Share Budget'}
              </Text>
              <Text style={[styles.subTitle]}>
                {'Add budget to share property by user'}
              </Text>
            </View>
            <TouchableOpacity
            // onPress={() => setVisibleConfirmDelete(true)}
            >
              <Image
                style={{
                  width: spacing(35),
                  height: spacing(35),
                  marginRight: spacing(20),
                  // borderRadius: 25,
                  tintColor: colors.primary,
                }}
                resizeMode="contain"
                source={require('../assets/icon_images/add2share.png')}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.rowComponenet}>
            <View>
              <Text style={[styles.realstateText]}> {'Dedicated Numbers'}</Text>
              <Text style={[styles.subTitle]}>
                {'Assign dedicated phone number '}
              </Text>
            </View>
            <TouchableOpacity
            //   onPress={() =>
            //   setVisibleConfirmDelete(true)
            // }
            >
              <Image
                style={{
                  width: spacing(35),
                  height: spacing(35),
                  marginRight: spacing(20),
                  // borderRadius: 25,
                  tintColor: colors.primary,
                }}
                resizeMode="contain"
                source={require('../assets/icon_images/phone.png')}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.rowComponenet}>
            <View>
              <Text style={[styles.realstateText]}> {'Delete Property'}</Text>
              <Text style={[styles.subTitle]}>
                {'Delete this to delete permanently'}
              </Text>
            </View>
            <TouchableOpacity onPress={() => setVisibleConfirmDelete(true)}>
              <Image
                style={{
                  width: spacing(35),
                  height: spacing(35),
                  marginRight: spacing(20),
                  // borderRadius: 25,
                  tintColor: colors.primary,
                }}
                resizeMode="contain"
                source={require('../assets/icon_images/delete.png')}
              />
            </TouchableOpacity>
          </View>

          {/* <View style={styles.rowComponenet}>
            <Text style={[styles.realstateText, {textAlign: 'center'}]}>
              {'Display'}
            </Text>
            <Switch
              trackColor={{false: '#767577', true: '#1ab394'}}
              thumbColor={'#ffffff'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={() => toggleSwitch(item)}
              value={isEnabled}
            />
          </View> */}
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
          <PopupView
            // containerStyle={{
            //   backgroundColor: 'transparent',
            //   opacity: 0.01,
            // }}
            onRequestClose={() => setUploadPopup(false)}
            visible={uploadPopup}
            cardStyle={styles.cardStyle}>
            <Text style={[styles.hurryText, {textAlign: 'center'}]}>
              {'Upload phone numbers list as CSV file.'}
            </Text>
            <TouchableOpacity
              onPress={() => onUploadContacts(item)}
              style={styles.button}>
              <Text style={[styles.hurryText, {textAlign: 'center'}]}>
                {'ok'}
              </Text>
            </TouchableOpacity>
          </PopupView>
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

          <ConfirmationDialog
            visible={showDialog2}
            confirmText={confirmText}
            cancelText={cancelText}
            // hideCancel={true}
            onRequestClose={() => setShowDialog2(false)}
            title={message}
            // "Are you sure to reject this telecaller "
            onConfirm={() => {
              setShowDialog2(false);
              if (
                item?.status === 1 &&
                item?.paid_amount > 0 &&
                item?.tele_budget === 0
              ) {
                navigation.navigate('TelemarketingBudget', {
                  item,
                  filterList,
                });
              } else {
                setShowDialog(true);
              }
            }}
          />
        </View>
      </ScrollView>
    </LinearGradient>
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
    fontSize: 16,
    color: colors.white,

    fontWeight: '400',
  },
  subTitle: {
    fontSize: 12,
    color: colors.skyblue,

    fontWeight: '400',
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
  rowComponenet: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: spacing(15),
    marginVertical: spacing(5),
    backgroundColor: colors.background,
    borderColor: 'white',
    borderWidth: 1,
    borderRadius: spacing(10),
    padding: spacing(10),
  },
  brokerComissionCompo: {
    flex: 1,
    flexDirection: 'row-reverse',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginVertical: spacing(20),
  },
});
