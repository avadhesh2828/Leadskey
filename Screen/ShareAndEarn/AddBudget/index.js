import React, {useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Text,
  Pressable,
} from 'react-native';
import {
  getShareAndEarnBudgetProducts,
  getShareAndEarnBudgetProperties,
  getShareAndEarnBudgetServices,
  myCallbackRequests,
  updateShareAndEarnBiddingProducts,
  updateShareAndEarnBiddingProperties,
  updateShareAndEarnBiddingServices,
} from '../../../api/auth';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../../Components/TabBar';
import TextBox from '../../../Components/textBox';
import {useUserInfo} from '../../../contexts/userInfo';
import {colors, SCREEN_HEIGHT, spacing} from '../../../constants/appStyles';
import Loader from '../../../Components/loader';
import {TextInput} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import RazorPayReferEarn from '../../../Services/razorPayReferEarn';
import {v4 as uuidv4} from 'uuid';
import Ionicons from 'react-native-vector-icons/Ionicons';
import onPressTabNavigation from '../../../util/navigation';

import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

export default function AddBudget(props) {
  console.log('AddBudget', props);
  const {user} = useUserInfo();
  const razorPayReferEarn = useRef();
  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());
  const {item, screenName, title} = props.navigation?.state?.params;

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState();
  const [noData, setNoData] = useState(true);
  const [bidding, setBidding] = useState(0);
  const [budget, setBudget] = useState();
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  function onItemPress(item) {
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
  const onPaymentSuccess = data => {
    console.log('Subscription onPaymentSuccess', data);
    setLoading(false);
    onPressTabNavigation(props.navigation, 'ShareAndEarn');
    // resetInputs();
  };

  const onPaymentFailed = data => {
    console.log('Subscription onPaymentFailed', data);
    setLoading(false);
  };

  const onPressUpdate = () => {
    setError(false);
    setErrorMsg('');
    try {
      // if (!bidding) {
      //   setError(true);
      //   setErrorMsg('Enter bidding is empty');
      // }
      // // else if (bidding <= 0) {
      //   setError(true);
      //   setErrorMsg('Enter bidding cannot be less then ₹1');
      // }
      // else
      if (!budget) {
        setError(true);
        setErrorMsg('Enter budget is empty');
      } else if (budget <= 0) {
        setError(true);
        setErrorMsg('Enter budget cannot be less then ₹1');
      } else if (budget < data?.['1']?.min_budget) {
        setError(true);
        setErrorMsg(`Add mininum ₹${data?.['1']?.min_budget}`);
      }
      // else if (bidding < data?.sande_bidding) {
      //   setError(true);
      //   setErrorMsg('Enter bidding cannot be less then mininmum bidding');
      // }
      else {
        setError(false);
        setErrorMsg('');
        setLoading(true);
        setTimeout(() => {
          razorPayReferEarn?.current?.startPayment();
        }, 1000);
      }
    } catch (error) {
      console.log('error', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (screenName === 'properties') {
      getMininmumPropertyData();
    } else if (screenName === 'services') {
      getMininmumServicesData();
    } else {
      getMininmumProductsData();
    }
  }, []);

  const getMininmumPropertyData = () => {
    setLoading(true);
    getShareAndEarnBudgetProperties({
      mobile: phone,
      mpin: mpin,
      property_id: item?.id,
    })
      .then(data => {
        if (data?.status) {
          setData(data?.responseData);
          setBidding(
            data?.responseData?.data?.sande_bidding > 0
              ? data?.responseData?.data?.sande_bidding
              : data?.responseData?.['1']?.min_bid,
          );
          console.log('Projects Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getMininmumProductsData = () => {
    setLoading(true);
    getShareAndEarnBudgetProducts({
      mobile: phone,
      mpin: mpin,
      product_id: item?.id,
    })
      .then(data => {
        if (data?.status) {
          setData(data?.responseData);
          setBidding(
            data?.responseData?.data?.sande_bidding > 0
              ? data?.responseData?.data?.sande_bidding
              : data?.responseData?.['1']?.min_bid,
          );
          console.log('Projects Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getMininmumServicesData = () => {
    setLoading(true);
    getShareAndEarnBudgetServices({
      mobile: phone,
      mpin: mpin,
      service_id: item?.id,
    })
      .then(data => {
        if (data?.status) {
          setData(data?.responseData);
          setBidding(
            data?.responseData?.data?.sande_bidding > 0
              ? data?.responseData?.data?.sande_bidding
              : data?.responseData?.['1']?.min_bid,
          );
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const onSaveBidding = data => {
    let body = {};
    if (screenName === 'properties') {
      body = {
        mobile: phone,
        mpin: mpin,
        product_id: item?.id,
        cat_id: item?.category_id,
        property_id: item?.id,
        bidding_amount: bidding,
      };
    } else if (screenName === 'services') {
      body = {
        mobile: phone,
        mpin: mpin,
        cat_id: item?.category_id,
        // pak_id: pak_id,
        bidding_amount: bidding,
        service_id: item?.id,
      };
    } else {
      body = {
        mobile: phone,
        mpin: mpin,
        product_id: item?.id,
        cat_id: item?.category_id,
        // pak_id: pak_id,
        bidding_amount: bidding,
      };
    }
    console.log('bidding_amount', body, props);
    (screenName === 'properties'
      ? updateShareAndEarnBiddingProperties(body)
      : screenName === 'services'
      ? updateShareAndEarnBiddingServices(body)
      : updateShareAndEarnBiddingProducts(body)
    )
      .then(res => {
        console.log('OnSuccesPaymetn', res);
        if (res.status && res.responseData) {
          Toast.show({
            type: 'success',
            text1: 'Bidding added Successfully',
          });
        } else {
          Toast.show({
            type: 'error',
            text1: res.message,
          });
        }
      })
      .catch(error => {
        Toast.show({
          type: 'error',
          text1: error.toString(),
        });
      });
  };
  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          padding: spacing(10),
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
        <Text style={styles.realstateText}>Add Budget</Text>
      </View>

      <ScrollView style={{flex: 1, width: '100%'}}>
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
          ) : (
            <View
              style={{
                flex: 1,

                alignContent: 'center',
                justifyContent: 'center',
                marginHorizontal: spacing(20),
              }}>
              <TextBox
                style={{
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: 18,
                  textAlign: 'center',
                  marginTop: spacing(20),
                }}>
                {title}
              </TextBox>
              <View
                style={{
                  flex: 1,
                  width: '100%',
                  alignContent: 'center',
                  justifyContent: 'center',

                  marginTop: spacing(40),
                  paddingTop: spacing(10),
                  backgroundColor: colors.background2,
                  shadowColor: colors.white,
                  shadowOffset: {width: 5, height: 5},
                  shadowOpacity: 1,
                  shadowRadius: 5,
                  paddingBottom: spacing(40),
                }}>
                <TextBox
                  style={{
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: 18,
                    textAlign: 'center',
                    marginVertical: spacing(20),
                  }}>
                  {`Balance:- ₹${data?.data?.budget_amount}`}
                </TextBox>
                <TextBox
                  style={{
                    color: colors.primary,
                    fontWeight: 'bold',
                    fontSize: 16,
                    textAlign: 'center',
                    marginVertical: spacing(10),
                  }}>
                  Add More
                </TextBox>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <TextInput
                    value={budget}
                    placeholder={'Enter Amount'}
                    onChangeText={text => setBudget(text)}
                    style={{
                      paddingHorizontal: 20,
                      borderBottomLeftRadius: 10,
                      borderTopLeftRadius: 10,
                      backgroundColor: colors.background3,
                      borderWidth: 1,
                      fontSize: 16,
                      borderColor: colors.background3,
                      // textAlign: 'left',
                      color: colors.white,
                      paddingVertical: 10,
                      height: spacing(50),
                      // height: '10%',
                      width: '40%',
                    }}
                    keyboardType="numeric"
                    placeholderTextColor={'white'}
                  />

                  <LinearGradient
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    colors={['#96939e', '#2b263e']}
                    style={{
                      borderBottomRightRadius: 10,
                      borderTopRightRadius: 10,
                      // paddingVertical: 15,
                      paddingHorizontal: spacing(8),
                      width: '30%',
                      height: spacing(55),
                      flexDirection: 'row',
                      alignContent: 'center',
                      justifyContent: 'center',
                    }}>
                    <TouchableOpacity
                      style={{
                        // width: '30%',
                        // borderRadius: 5,

                        alignItems: 'center',
                        justifyContent: 'center',
                        // backgroundColor: colors.primary,
                      }}
                      onPress={() => onPressUpdate()}>
                      <TextBox
                        style={{
                          color: '#fff',
                          fontWeight: '500',
                          fontSize: 16,
                          textAlign: 'center',
                        }}>
                        Add
                      </TextBox>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
                {error && (
                  <TextBox style={{color: '#f00', textAlign: 'center'}}>
                    {errorMsg}
                  </TextBox>
                )}
              </View>
              <View
                style={{
                  flex: 1,
                  width: '100%',
                  alignContent: 'center',
                  justifyContent: 'center',

                  marginTop: spacing(40),
                  paddingVertical: spacing(10),
                  backgroundColor: colors.background2,
                  shadowColor: colors.white,
                  shadowOffset: {width: 5, height: 5},
                  shadowOpacity: 1,
                  shadowRadius: 5,
                }}>
                {/* ) : null} */}

                <TextBox
                  style={{
                    color: colors.primary,
                    fontWeight: 'bold',
                    fontSize: 18,
                    textAlign: 'center',
                    marginTop: spacing(20),
                  }}>
                  Bidding
                </TextBox>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <TouchableOpacity
                    onPress={() =>
                      setBidding(
                        bidding !== data?.['1']?.min_bid ? bidding - 1 : 5,
                      )
                    }>
                    <MCIcon name="minus" size={25} color={colors.primary} />
                  </TouchableOpacity>
                  <TextBox
                    style={{
                      color: colors.primary,

                      paddingHorizontal: 20,
                      borderRadius: 10,
                      backgroundColor: colors.background3,
                      borderWidth: 1,
                      fontSize: 16,
                      borderColor: colors.background3,
                      textAlign: 'center',
                      color: colors.white,
                      paddingVertical: 10,
                      marginVertical: 20,
                      marginHorizontal: spacing(10),
                    }}>
                    ₹{bidding}
                  </TextBox>
                  {/* <TextInput
                    value={bidding}
                    // placeholder={'Enter bid'}
                    editable={false}
                    onChangeText={text => setBidding(text)}
                    style={{
                      paddingHorizontal: 20,
                      borderRadius: 10,
                      backgroundColor: colors.background3,
                      borderWidth: 1,
                      fontSize: 16,
                      borderColor: colors.background3,
                      textAlign: 'center',
                      color: colors.white,
                      paddingVertical: 10,
                      marginVertical: 20,
                      marginHorizontal: spacing(10),
                      // height: '10%',
                    }}
                    placeholderTextColor={'white'}
                    keyboardType="numeric"
                  /> */}
                  {/* {data?.sande_bidding ? ( */}

                  {/* ) : null} */}

                  <TouchableOpacity onPress={() => setBidding(bidding + 1)}>
                    <MCIcon name="plus" size={25} color={colors.primary} />
                  </TouchableOpacity>
                </View>
                {/* {error && (
                  <TextBox style={{color: '#f00', paddingHorizontal: 20}}>
                    {errorMsg}
                  </TextBox>
                )} */}
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    marginTop: 10,
                    borderRadius: 5,

                    paddingHorizontal: spacing(8),
                    height: 40,
                    flexDirection: 'row',
                    alignContent: 'center',
                    justifyContent: 'center',
                    marginHorizontal: '35%',
                    marginBottom: spacing(20),
                  }}>
                  <TouchableOpacity
                    style={{
                      // width: '30%',
                      // borderRadius: 5,

                      alignItems: 'center',
                      justifyContent: 'center',
                      // backgroundColor: colors.primary,
                    }}
                    onPress={() => onSaveBidding()}>
                    <TextBox
                      style={{
                        color: '#fff',
                        fontWeight: 'bold',
                        fontSize: 14,
                        textAlign: 'center',
                      }}>
                      Update
                    </TextBox>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
      {/* <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="projects"
          onHomePress={onHomePress}
          onWalletPress={onWalletPress}
          onSaveEarnPress={onSaveEarnPress}
          onProfilePress={onProjectsPress}
        />
        
      </View> */}
      <RazorPayReferEarn
        onSuccessPayement={onPaymentSuccess}
        onFailedPayement={onPaymentFailed}
        transactionId={transactionId}
        amount={budget}
        project_id={item?.id}
        cat_id={item?.category_id}
        biddingAmount={bidding}
        screenName={screenName}
        ref={razorPayReferEarn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,

    fontWeight: '600',
  },
});
