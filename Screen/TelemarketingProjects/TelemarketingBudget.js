import React, {useEffect, useState} from 'react';
import {StyleSheet, View, ScrollView, TextInput, Text} from 'react-native';
import {addBudget, getCallCharges, storeBudget} from '../../api/auth';
import GradientButton from '../../Components/button/gradientButton';
import Loader from '../../Components/loader';
import TabBar from '../../Components/TabBar';
import TextBox from '../../Components/textBox';
import {colors, fontSize, spacing} from '../../constants/appStyles';
import {useUserInfo} from '../../contexts/userInfo';
import Toast from 'react-native-toast-message';

export default function TelemarketingBudget(props) {
  const [amount, setAmount] = useState('');
  const item = props.navigation.getParam('item');
  const refetchData = props.navigation.getParam('refetchData');
  const project_id = item?.id;
  const project_type = item?.isRealEstate ? 're' : 'pr';
  const isPublished = props.navigation.getParam('isPublished');
  //budget is equal to amount

  const renderRow = (name, value) => (
    <View style={styles.row}>
      <View style={styles.leftCol}>
        <TextBox color="white">{name} :</TextBox>
      </View>
      <View style={styles.rightCol}>
        <TextBox color="goldLight" bold>
          {value}
        </TextBox>
      </View>
    </View>
  );

  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const id = user?.inv_id;
  const [isLoading, setLoading] = useState(false);
  const [isStoring, setStoring] = useState(false);
  const [data, setData] = useState([]);
  const [low, setLow] = useState(false);
  const [callCharges, setCallCharges] = useState({});

  useEffect(() => {
    setLoading(true);
    getCallCharges(phone, mpin)
      .then(res => {
        console.log('res', res);
        setCallCharges(res?.responseData?.TelCallerCharges);
        setData(res?.responseData?.WalletBalance);
        setLoading(false);
      })
      .catch(er => {
        console.log('error is', er);
        setLoading(false);
      });
  }, []);

  const storeData = () => {
    setStoring(true);
    if (amount < 500) {
      setLow(true);
      setStoring(false);
      return;
    } else if (amount >= 500) {
      storeBudget(phone, mpin, project_id, project_type, amount)
        .then(data => {
          if (data.status) {
            // setData(data.responseData);
            console.log('Budget Data  ', data);
            Toast.show({
              type: 'success',
              text1: data?.message,
            });
            // refetchData();
            props.navigation.navigate('TelemarketingProjects');
          } else {
            Toast.show({
              type: 'error',
              text1: data?.message,
            });
          }
        })
        .catch(er => {
          console.log('error is', er);
          Toast.show({
            type: 'error',
            text1: er?.response?.data?.message,
          });
        })
        .finally(() => {
          setStoring(false);
        });
    }
  };

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      {isLoading ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          <Loader large />
        </View>
      ) : (
        <ScrollView style={{flex: 1, width: '100%'}}>
          <View style={{height: 10}}></View>
          {/* <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            // marginHorizontal: 20,
          }}></View> */}
          <View style={{paddingHorizontal: spacing(20)}}>
            <View
              style={
                {
                  // alignItems: 'center',
                }
              }>
              <TextBox
                style={{
                  color: colors.goldLight,
                  fontWeight: 'bold',
                  marginVertical: spacing(10),
                  fontSize: fontSize(18),
                }}>
                Add budget to PROJECT
              </TextBox>
              {/* <TextBox
                style={{
                  color: colors.white,
                  fontWeight: 'bold',
                  marginVertical: spacing(15),
                  fontSize: fontSize(18),
                  // textAlign: 'center',
                  paddingLeft: spacing(15),
                }}>
                Call Charges
              </TextBox> */}
            </View>

            {/* <View
              style={{
                paddingLeft: spacing(20),
                alignItems: 'center',
              }}>
              {renderRow('Intersted', `₹ ${data?.TelCalCharges?.interested}`)}
              {renderRow(
                'No Intersted',
                `₹ ${data?.TelCalCharges?.not_interested}`,
              )}
              {renderRow('Site Visit', `₹ ${data?.TelCalCharges?.site_visit}`)}
              {renderRow('Call Back', `₹ ${data?.TelCalCharges?.call_again}`)}
            </View> */}
            <View style={{marginTop: spacing(30), alignItems: 'center'}}>
              <TextBox color="gray" type="body1">
                Wallet Balance:
              </TextBox>
              <TextBox
                color="goldLight"
                bold
                type="h6"
                style={{marginTop: spacing(10)}}>
                ₹ {data}
              </TextBox>
            </View>
            <View
              style={{
                marginTop: spacing(20),
                flexDirection: 'row',
                // backgroundColor: 'yellow',
                // padding: spacing(20),
              }}>
              <TextBox color="red">* </TextBox>
              <TextBox color={low ? 'red' : 'white'}>
                Enter Your Budget For Telecalling (min: ₹ 500)
              </TextBox>
            </View>
            <View
              style={{
                marginTop: spacing(20),
                // alignItems: 'center',
                flexDirection: 'row',
                justifyContent: 'space-around',
              }}>
              <TextBox
                style={{
                  color: colors.goldLight,
                  fontWeight: 'bold',
                  marginVertical: spacing(10),
                  fontSize: fontSize(18),
                }}>
                Add Budget
              </TextBox>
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
                  width: '60%',
                }}
                onChangeText={text => {
                  setAmount(text);
                }}
                value={amount}
              />
            </View>
            <View
              style={{
                marginTop: spacing(25),
                alignItems: 'center',
              }}>
              <GradientButton
                onPress={() => {
                  storeData();
                }}
                style={{
                  alignItems: 'center',
                  minWidth: 100,
                  justifyContent: 'center',
                }}>
                {isStoring ? (
                  <Loader />
                ) : (
                  <Text style={{color: colors.goldLight, fontWeight: 'bold'}}>
                    {' '}
                    Proceed
                  </Text>
                )}
              </GradientButton>
            </View>
            <View
              style={{
                marginTop: spacing(20),
                flexDirection: 'row',
                // backgroundColor: 'yellow',
                // padding: spacing(20),
              }}>
              <TextBox color="red"> *</TextBox>
              <TextBox color={'white'}>
                {` Hi! Publisher you will be charged ${callCharges?.customer_charges} rupees per pulse.`}
              </TextBox>
            </View>
            <View
              style={{
                marginTop: spacing(20),
                flexDirection: 'row',
                // backgroundColor: 'yellow',
                // padding: spacing(20),
              }}>
              <TextBox color="red"> *</TextBox>
              <TextBox color={'white'}>
                {`The pulse is counted for ${callCharges?.pulse} seconds.`}
              </TextBox>
            </View>
          </View>

          {/* <View
            style={{
              paddingTop: spacing(20),
              paddingLeft: spacing(20),
              // alignItems: 'center',
            }}>
            <TextBox
              style={{
                color: colors.white,
                fontWeight: 'bold',
                // marginVertical: spacing(15),
                fontSize: fontSize(18),
                // textAlign: 'center',
                paddingLeft: spacing(15),
              }}>
              History
            </TextBox>
          </View> */}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: spacing(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftCol: {
    flex: 1,
    alignItems: 'center',
  },
  rightCol: {
    flex: 1,
    alignItems: 'center',
  },
});
