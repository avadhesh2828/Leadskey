import React, {useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Text,
} from 'react-native';
import {myCallbackRequests} from '../../../api/auth';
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

export default function AddBudget(props) {
  console.log('AddBudget', props);
  const {user} = useUserInfo();
  const razorPayReferEarn = useRef();
  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());
  const {item} = props.navigation?.state?.params;

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [noData, setNoData] = useState(true);
  const [bidding, setBidding] = useState();
  const [budget, setBudget] = useState();
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoading(true);
    myCallbackRequests(phone, mpin)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setData([...data.responseData].reverse());
          console.log('My Callback Request Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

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
    props.navigation.goBack();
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
      if (!bidding) {
        setError(true);
        setErrorMsg('Enter bidding is empty');
      } else if (bidding <= 0) {
        setError(true);
        setErrorMsg('Enter bidding cannot be less then ₹1');
      } else if (!budget) {
        setError(true);
        setErrorMsg('Enter budget is empty');
      } else if (budget <= 0) {
        setError(true);
        setErrorMsg('Enter budget cannot be less then ₹1');
      } else {
        setError(false);
        setErrorMsg('');
        setLoading(true);
        razorPayReferEarn?.current?.startPayment();
      }
    } catch (error) {
      setLoading(false);
      console.log('error', error);
    } finally {
      setLoading(false);
    }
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
      {isLoading && <Loader />}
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
                marginTop: spacing(20),
              }}>
              {/* <View
                style={{
                  flex: 1,

                  alignContent: 'center',
                  justifyContent: 'center',

                  marginTop: spacing(20),
                  paddingVertical: spacing(10),
                  backgroundColor: colors.background2,
                  shadowColor: colors.white,
                  shadowOffset: {width: 5, height: 5},
                  shadowOpacity: 1,
                  shadowRadius: 5,
                  // borderWidth: 1,
                  // borderColor: colors.background,
                }}>
               
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    marginTop: 30,
                    borderRadius: 5,

                    paddingHorizontal: spacing(8),
                    height: 40,
                    flexDirection: 'row',
                    alignContent: 'center',
                    justifyContent: 'center',
                    marginHorizontal: '35%',
                  }}>
                  <TouchableOpacity
                    style={{
                      // width: '30%',
                      // borderRadius: 5,

                      alignItems: 'center',
                      justifyContent: 'center',
                      // backgroundColor: colors.primary,
                    }}
                    onPress={() => setSelected(4)}>
                    <TextBox
                      style={{
                        color: '#fff',
                        fontWeight: 'bold',
                        fontSize: 14,
                        textAlign: 'center',
                      }}>
                      Add Amount
                    </TextBox>
                  </TouchableOpacity>
                </LinearGradient>
              </View> */}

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
                <TextBox
                  style={{
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: 18,
                    textAlign: 'center',
                    marginTop: spacing(20),
                  }}>
                  Bidding
                </TextBox>
                <TextInput
                  value={bidding}
                  placeholder={'Enter bid'}
                  onChangeText={text => setBidding(text)}
                  style={{
                    paddingHorizontal: 20,
                    borderRadius: 10,
                    backgroundColor: colors.background3,
                    borderWidth: 1,
                    fontSize: 16,
                    borderColor: colors.background3,
                    textAlign: 'left',
                    color: colors.white,
                    paddingVertical: 10,
                    marginVertical: 20,
                    marginHorizontal: '15%',
                    // height: '10%',
                  }}
                  placeholderTextColor={'white'}
                  keyboardType="numeric"
                />
                <TextBox
                  style={{
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: 18,
                    textAlign: 'center',
                    marginTop: spacing(20),
                  }}>
                  Budget
                </TextBox>
                <TextInput
                  value={budget}
                  placeholder={'Enter budget'}
                  onChangeText={text => setBudget(text)}
                  style={{
                    paddingHorizontal: 20,
                    borderRadius: 10,
                    backgroundColor: colors.background3,
                    borderWidth: 1,
                    fontSize: 16,
                    borderColor: colors.background3,
                    // textAlign: 'left',
                    color: colors.white,
                    paddingVertical: 10,
                    margin: 10,
                    marginHorizontal: '15%',
                    // height: '10%',
                  }}
                  keyboardType="numeric"
                  placeholderTextColor={'white'}
                />
                {error && (
                  <TextBox style={{color: '#f00', paddingHorizontal: 100}}>
                    {errorMsg}
                  </TextBox>
                )}
                <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={['#96939e', '#2b263e']}
                  style={{
                    marginTop: 30,
                    borderRadius: 5,

                    paddingHorizontal: spacing(8),
                    height: 40,
                    flexDirection: 'row',
                    alignContent: 'center',
                    justifyContent: 'center',
                    marginHorizontal: '35%',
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
        onSuccess={onPaymentSuccess}
        onFailed={onPaymentFailed}
        transactionId={transactionId}
        amount={budget}
        project_id={item?.pr_id}
        cat_id={item?.cat_id}
        ref={razorPayReferEarn}
        bidding_amount={bidding}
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
