import React, {useState, useEffect, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {RadioButton} from 'react-native-paper';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../Components/TabBar';
import TextBox from '../Components/textBox';
import {useUserInfo} from '../contexts/userInfo';
import RazorPaymentWallet from '../Services/razorPaymentWallet';
import {
  getTransactionIdWallet,
  walletBalance,
  getWithdrawFundDetails,
  getWithdrawFund,
  walletHistory,
  getBankDetails,
} from '../api/auth';
import Toast from 'react-native-toast-message';
import 'react-native-get-random-values';
import {v4 as uuidv4} from 'uuid';
import ConfirmationDialog from '../Components/confirmationDialog';
import Card from '../Components/card';
import Loader from '../Components/loader';
import {colors} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import onPressTabNavigation from '../util/navigation';

export default function Wallet(props) {
  const razorpayRef = useRef();
  const walletHistoryRef = useRef();
  const {logout, user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const inv_id = user?.inv_id;
  const [loading, setLoading] = useState(false);
  const [balanceLoading, setBalanceLoading] = useState(true);
  const [checked, setChecked] = useState('first');
  const [name, setName] = useState('');
  const [walletBal, setWalletBal] = useState('');
  const [amount, setAmount] = useState('');
  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());
  const [loadingPage, setLoadingPage] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showDialog, setShowDialog] = React.useState(false);
  const [dialogMsg, setDialogMsg] = useState('');
  const [showDialog2, setShowDialog2] = React.useState(false);
  const [dialogMsg2, setDialogMsg2] = useState('');
  console.log('transactionId ', transactionId);
  const [bank_ac_no, setBank_ac_no] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [bank_name, setBank_name] = useState('');
  const [showDialog3, setShowDialog3] = React.useState(false);
  const [dialogMsg3, setDialogMsg3] = useState('');
  const [showDialog4, setShowDialog4] = React.useState(false);
  const [dialogMsg4, setDialogMsg4] = useState('');

  const [isLoadingHistory, setLoadingHistory] = useState(true);
  const [data, setData] = useState([]);

  const getData = () => {
    walletHistory(phone, mpin, inv_id)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setData([...data.responseData].reverse());
          console.log('Wallet History Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Wallet History finally bllock');
        setLoadingHistory(false);
      });
  };

  useEffect(() => {
    fetchBalance();
    getData();
  }, []);

  // const fetchWalletHistory = () => {
  //   walletHistoryRef.current?.fetchWalletHistory();
  // };

  const fetchBalance = () => {
    setBalanceLoading(true);
    walletBalance(phone, mpin)
      .then(data => {
        if (data.status) {
          setName(data.responseData.inv_name);
          if (data.responseData.wallet_balance)
            setWalletBal(data.responseData.wallet_balance);
          else setWalletBal('0');

          console.log('Wallet Data of user ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Wallet finally bllock');
      });
  };

  const onAddFund = () => {
    setLoading(true);
    setError(false);
    setErrorMsg('');
    //     let trans_id="Tr-"+uuidv4();
    //     setTransactionId(trans_id);
    // console.log("UUID",trans_id);
    // const data = {
    //   mobile:phone,
    //   mpin:mpin,
    //   inv_id:inv_id,
    //   amount,
    //   trans_id:transactionId,
    // };
    if (amount === '') {
      setLoading(false);
      setError(true);
      setErrorMsg('Enter Amount !');
      return;
    }
    getTransactionIdWallet(phone, mpin, inv_id, amount, transactionId)
      .then(res => {
        console.log('Response of payment-init api is ', res);
        if (res.status && res.responseData) {
          console.log(
            'getTransactionIdWallet Api responce',
            res.responseData.trans_id,
          );
          setTransactionId(res.responseData.trans_id);
          setTimeout(() => {
            startPayment();
          }, 200);
        } else {
          onError(res.message);
        }
      })
      .catch(error => {
        console.log('error razorpay', {error});
        onError(error.toString());
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const onWithdrawFund = () => {
    setLoading(true);
    setError(false);
    setErrorMsg('');
    setDialogMsg('');
    if (amount === '') {
      setError(true);
      setErrorMsg('Enter Amount !');
      setLoading(false);
      return;
    }
    getWithdrawFundDetails(phone, mpin, inv_id)
      .then(res => {
        console.log('Response of Withdraw-init api is ', res);
        if (res.status && res.responseData) {
          if (res.responseData.wallet_balance >= amount) {
            if (res.responseData['0'].min_withdraw_amount > amount) {
              setError(true);
              setErrorMsg(
                'Enter Amount larger than ' +
                  res.responseData['0'].min_withdraw_amount,
              );
            } else if (res.responseData['0'].max_withdraw_amount < amount) {
              setError(true);
              setErrorMsg(
                'Enter Amount less than ' +
                  res.responseData['0'].max_withdraw_amount,
              );
            } else {
              console.log(
                'Wallet balance is sufficent for withdraw and charge is ',
                res.responseData['0'].withdraw_charges,
              );
              setDialogMsg(
                'Your are withdraw amount ' +
                  '₹' +
                  amount +
                  '\n Withdraw charge is : ' +
                  res.responseData['0'].withdraw_charges +
                  '%',
              );
              setShowDialog(true);
            }
          } else {
            setError(true);
            setErrorMsg('Wallet balance is in-sufficent for withdraw');
          }
        } else {
          onError(res.message);
        }
      })
      .catch(error => {
        console.log('error in Withdraw', {error});
        setLoading(false);
        onError(error.toString());
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getBankData = () => {
    setShowDialog3(false);
    setDialogMsg3('');
    setShowDialog4(false);
    setDialogMsg4('');
    setLoading(true);
    setError(false);
    setErrorMsg('');
    getBankDetails(phone, mpin)
      .then(data => {
        if (data.status) {
          setBank_ac_no(data.responseData.bank_ac_no);
          setIfsc(data.responseData.ifsc);
          setBank_name(data.responseData.bank_name);
          console.log('Bank Details of user ', data);
          if (
            data.responseData.bank_ac_no !== '' &&
            data.responseData.ifsc !== '' &&
            data.responseData.bank_ac_no !== null &&
            data.responseData.ifsc !== null &&
            data.responseData.bank_ac_no !== 'null' &&
            data.responseData.ifsc !== 'null' &&
            data.responseData.bank_ac_no !== 'Null' &&
            data.responseData.ifsc !== 'Null'
          ) {
            setDialogMsg3(
              '₹ ' +
                amount +
                ' is transfer to \n' +
                'A/c : ' +
                data.responseData.bank_ac_no +
                ' and IFSC : ' +
                data.responseData.ifsc +
                '',
            );
            setShowDialog3(true);
          } else {
            setDialogMsg4(
              '₹ ' +
                amount +
                ' withdraw request not proceed .\n Please update bank details !',
            );
            setShowDialog4(true);
          }
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Bank Details finally bllock');
        setLoading(false);
      });
  };

  const withdrawFund = () => {
    setShowDialog2(false);
    setDialogMsg2('');
    setLoading(true);
    setError(false);
    setErrorMsg('');
    setDialogMsg('');
    getWithdrawFund(phone, mpin, inv_id, amount)
      .then(res => {
        console.log('Response of Withdraw-Fund-init api is ', res);
        if (res.status && res.responseData) {
          //  console.log("Withdraw funds reques is ",res.responseData);
          setDialogMsg2(res.responseData);
          setShowDialog2(true);
          //  Toast.show({
          //   // type: 'error',
          //   text1:"Withdraw request Accepted .",
          //   text2: res.responseData,
          // });
          fetchBalance();
          resetInputs();
          getData();
        } else {
          onError(res.message);
        }
      })
      .catch(error => {
        console.log('error in Withdraw', {
          error: error?.response?.data?.message,
        });
        setLoading(false);
        onError(error?.response?.data?.message || error.toString());
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const startPayment = () => {
    razorpayRef.current?.startPayment();
  };

  const onError = message => {
    Toast.show({
      type: 'error',
      text1: 'Error occured !',
      text2: message,
    });
  };

  const resetInputs = () => {
    setLoading(false);
    setAmount('');
  };

  const onPaymentSuccess = data => {
    fetchBalance();
    resetInputs();
    getData();
  };

  const onPaymentFailed = data => {
    console.log('Wallet onPaymentFailed', data);
    setLoading(false);
  };

  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
  }
  function onHome2Press() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home2'})],
      }),
    );
  }
  function onWalletPress() {}
  function onSaveEarnPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'SaveEarn'})],
      }),
    );
  }
  function onProjectsPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Projects'})],
      }),
    );
  }

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView>
        <View
          style={{
            flex: 1,
            width: '100%',
            alignItems: 'center',
            backgroundColor: colors.background,
          }}>
          <View style={{alignItems: 'center', marginTop: 30}}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <TextBox style={styles.priceText}>₹ </TextBox>
              <TextBox style={styles.priceText}>{walletBal}</TextBox>
            </View>
            <TextBox style={{fontSize: 12, color: colors.primary}}>
              CURRENT BALANCE
            </TextBox>
          </View>
          <View
            style={{flexDirection: 'row', width: '80%', marginVertical: 20}}>
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RadioButton
                value="first"
                uncheckedColor={colors.primary}
                color={colors.primary}
                status={checked === 'first' ? 'checked' : 'unchecked'}
                onPress={() => setChecked('first')}
              />
              <TextBox style={{color: colors.primary}}>Add Funds</TextBox>
            </View>
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RadioButton
                value="second"
                uncheckedColor={colors.primary}
                color={colors.primary}
                status={checked === 'second' ? 'checked' : 'unchecked'}
                onPress={() => setChecked('second')}
              />
              <TextBox style={{color: colors.primary}}>Withdrawl Funds</TextBox>
            </View>
          </View>
          <View style={{width: '80%'}}>
            <TextInput
              selectionColor={colors.primary}
              placeholder="Amount"
              keyboardType="number-pad"
              placeholderTextColor={colors.white}
              style={{
                paddingVertical: 5,
                paddingHorizontal: 20,
                borderRadius: 5,
                fontSize: 16,
                borderWidth: 1,
                borderColor: colors.primary,
                color: colors.white,
                backgroundColor: colors.background2,
              }}
              onChangeText={text => {
                setAmount(text);
              }}
              value={amount}
            />
          </View>
          <View style={{flexDirection: 'row', width: '80%', marginTop: 20}}>
            <TouchableOpacity
              style={{
                flex: 1,
                borderRadius: 50,
                padding: 3,
                backgroundColor: '#aaa',
                justifyContent: 'center',
                alignItems: 'center',
                marginHorizontal: 5,
              }}
              onPress={() => {
                setAmount((Number(amount) + Number(500)).toString());
              }}>
              <TextBox style={{color: '#fff', fontSize: 13}}>+ ₹500</TextBox>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                borderRadius: 50,
                padding: 3,
                backgroundColor: '#aaa',
                justifyContent: 'center',
                alignItems: 'center',
                marginHorizontal: 5,
              }}
              onPress={() => {
                setAmount((Number(amount) + Number(1000)).toString());
              }}>
              <TextBox style={{color: '#fff', fontSize: 13}}>+ ₹1000</TextBox>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                padding: 3,
                borderRadius: 50,
                backgroundColor: '#aaa',
                justifyContent: 'center',
                alignItems: 'center',
                marginHorizontal: 5,
              }}
              onPress={() => {
                setAmount((Number(amount) + Number(5000)).toString());
              }}>
              <TextBox style={{color: '#fff', fontSize: 13}}>+ ₹5000</TextBox>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                padding: 3,
                borderRadius: 50,
                backgroundColor: '#aaa',
                justifyContent: 'center',
                alignItems: 'center',
                marginHorizontal: 5,
              }}
              onPress={() => {
                setAmount((Number(amount) + Number(10000)).toString());
              }}>
              <TextBox style={{color: '#fff', fontSize: 13}}>+ ₹10000</TextBox>
            </TouchableOpacity>
          </View>
          <View style={{height: 25, marginTop: 10}}>
            {error ? (
              <TextBox style={{color: 'red', fontSize: 12}}>{errorMsg}</TextBox>
            ) : null}
          </View>

          <View
            style={{
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{
                marginTop: 30,
                borderRadius: 20,
                width: '50%',
                height: 40,
                alignContent: 'center',
                justifyContent: 'center',
              }}>
              {loading ? (
                <ActivityIndicator
                  size={'large'}
                  color={colors.primary}></ActivityIndicator>
              ) : (
                <TouchableOpacity
                  style={{
                    width: 'auto',
                    // borderRadius: 5,

                    alignItems: 'center',
                    justifyContent: 'center',
                    // backgroundColor: colors.primary,
                  }}
                  onPress={checked === 'first' ? onAddFund : onWithdrawFund}>
                  <TextBox
                    style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                    {checked === 'first' ? 'DEPOSIT' : 'WITHDRAWL'}
                  </TextBox>
                </TouchableOpacity>
              )}
            </LinearGradient>
          </View>

          {/* {loading ? (
            <View style={{marginTop: 5, width: '60%', height: 40}}>
              <Loader large></Loader>
            </View>
          ) : (
            <View style={{marginTop: 5, width: '60%'}}>
              <TouchableOpacity
                style={{
                  width: 'auto',
                  borderRadius: 5,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: colors.primaryLight,
                }}
                onPress={checked === 'first' ? onAddFund : onWithdrawFund}>
                <TextBox
                  style={{color: '#fff', fontWeight: '500', fontSize: 16}}>
                  {checked === 'first' ? 'DEPOSIT' : 'WITHDRAWL'}
                </TextBox>
              </TouchableOpacity>
            </View>
          )} */}
          <ConfirmationDialog
            visible={showDialog}
            onRequestClose={() => setShowDialog(false)}
            confirmText="Withdraw"
            title={dialogMsg}
            onConfirm={() => {
              setShowDialog(false);
              getBankData();
            }}
          />
          <ConfirmationDialog
            visible={showDialog3}
            onRequestClose={() => setShowDialog3(false)}
            confirmText="Proceed"
            // hideCancel={true}
            title={dialogMsg3}
            onConfirm={() => {
              setShowDialog3(false);
              withdrawFund();
            }}
          />
          <ConfirmationDialog
            visible={showDialog4}
            onRequestClose={() => setShowDialog4(false)}
            confirmText="Update"
            // hideCancel={true}
            title={dialogMsg4}
            onConfirm={() => {
              setShowDialog4(false);
              props.navigation.navigate('BankDetails');

              //Navigate to Bank Details page .
            }}
          />
          <ConfirmationDialog
            visible={showDialog2}
            onRequestClose={() => setShowDialog2(false)}
            confirmText="Ok"
            hideCancel={true}
            title={dialogMsg2}
            onConfirm={() => {
              setShowDialog2(false);
              // withdrawFund();
              setAmount('');
            }}
          />
          <View
            style={{
              width: '100%',
              marginTop: 10,
            }}>
            <TextBox style={{fontSize: 18, margin: 10}}>
              Transaction History
            </TextBox>
            {isLoadingHistory ? (
              <View
                style={[
                  styles.container,
                  {
                    justifyContent: 'center',
                    marginTop: 25,
                    height: 90,
                    marginBottom: 50,
                  },
                ]}>
                <Loader large />
                {/* <ActivityIndicator size="large" color="#00ff00" /> */}
              </View>
            ) : data.length ? (
              <ScrollView>
                {data.map(item => (
                  <Card
                    // key={item.transaction_id}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginHorizontal: 15,
                      margin: 2,
                    }}>
                    <View
                      style={{
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                      }}>
                      <TextBox
                        style={{
                          fontSize: 12,
                          paddingRight: 15,
                          color: colors.white,
                        }}>
                        {item.updated_at.split('T')[0]}
                        {'   ' +
                          item.updated_at.split('T')[1].split('.')[0]}{' '}
                        {/* <TextBox style={{fontSize: 12, paddingRight:15,color: 'green'}}>{"   "+"Success"}</TextBox>  */}
                      </TextBox>
                      <TextBox style={{fontSize: 10, color: colors.white}}>
                        {item.message}
                      </TextBox>
                    </View>
                    <View></View>
                    <View
                      style={{flexDirection: 'column', alignItems: 'center'}}>
                      {/* <TextBox style={{fontSize: 16}}>{item.ac_type}</TextBox> */}
                      <TextBox
                        bold
                        style={
                          item.ac_type === 'Dr'
                            ? {fontSize: 16, color: 'red'}
                            : {fontSize: 16, color: 'green'}
                        }>
                        ₹ {Number(item.amount).toFixed(2)}
                      </TextBox>
                    </View>
                  </Card>
                ))}
                {console.log('Data is ', data)}
                {/* <View style={{height: 400}}></View> */}
              </ScrollView>
            ) : (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <TextBox style={{fontSize: 20}}>Data not available</TextBox>
              </View>
            )}
            {/* <View
            style={{
              marginVertical: 30,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <TextBox style={{ color: "#aaa", fontSize: 16 }}>
              No Transaction Found
            </TextBox>
          </View> */}
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
          elevation: 10,
          backfaceVisibility: 'hidden',
        }}>
        <TabBar
          screen="wallet"
          onHomePress={() => onPressTabNavigation(props.navigation, 'Home')}
          onProfilePress={() =>
            onPressTabNavigation(props.navigation, 'Profile')
          }
          // onWalletPress={()=>onPressTabNavigation(props.navigation,'Wallet')}
          onhelpPress={() =>
            onPressTabNavigation(props.navigation, 'Dashboard')
          }
          onAddPropertyPress={() =>
            onPressTabNavigation(props.navigation, 'AddProperty')
          }
        />
      </View>
      <RazorPaymentWallet
        onSuccess={onPaymentSuccess}
        onFailed={onPaymentFailed}
        transactionId={transactionId}
        amount={amount}
        ref={razorpayRef}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
  },
});
