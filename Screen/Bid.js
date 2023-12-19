import React, {useEffect, useState} from 'react';
import {TextInput, TouchableOpacity, View} from 'react-native';
import {addBid, storeBid} from '../api/auth';
import Loader from '../Components/loader';
import TextBox from '../Components/textBox';
import {colors} from '../constants/appStyles';
import {useUserInfo} from '../contexts/userInfo';
import Toast from 'react-native-toast-message';

export default function Bid(props) {
  const item = props.navigation.getParam('item');
  const category_name = item?.category_name || 'null';
  const project_name = item?.project_name || 'null';
  const project_id = item?.id || 'null';
  const [amount, setAmount] = useState('');
  console.log('Bid Screen props.item ', item);

  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isBid, setIsBid] = useState(false);
  const getData = () => {
    setLoading(true);
    console.log('Bid Screen data is ', phone, mpin, project_id);
    addBid(phone, mpin, project_id)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setData(data.responseData);
          console.log('Projects Data in Bid Screen ', data.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally block');
        setLoading(false);
      });
  };

  useEffect(() => {
    getData();
  }, []);

  function onPressSubmit() {
    setIsBid(true);
    console.log('Bid function called', phone, mpin, project_id, amount);
    if (amount === '') {
      Toast.show({
        type: 'error',
        text1: 'Please Enter Amount !',
      });
      setIsBid(false);
      return;
    } else {
      storeBid(phone, mpin, project_id, amount)
        .then(data => {
          if (data.status) {
            // const reversed = new Map([...map1].reverse());
            // setData(data.responseData);
            console.log('Bid api data ', data);
            Toast.show({
              type: 'success',
              text1: data.message,
            });
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          // console.log('Projects finally bllock');
          setAmount('');
          setIsBid(false);
        });
    }
  }

  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        alignItems: 'center',
        backgroundColor:colors.white,
        // justifyContent: 'center',
      }}>
      {isLoading ? (
        <View style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
          <Loader large />
        </View>
      ) : (
        <>
          <View
            style={{
              width: '80%',
              marginTop: 20,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View style={{flex: 1}}>
                <TextBox>Category</TextBox>
              </View>
              <View style={{flex: 1, marginLeft: 20}}>
                <TextInput style={{fontWeight: 'bold'}}>
                  {category_name}
                </TextInput>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View style={{flex: 1}}>
                <TextBox>Project Name</TextBox>
              </View>
              <View style={{flex: 1, marginLeft: 20}}>
                <TextInput style={{fontWeight: 'bold'}}>
                  {project_name}
                </TextInput>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View style={{flex: 1}}>
                <TextBox>Base Selling Price</TextBox>
              </View>
              <View style={{flex: 1, marginLeft: 20}}>
                <TextInput style={{fontWeight: 'bold'}}>
                  ₹{data['0']?.base_sale_value}
                </TextInput>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View style={{flex: 1}}>
                <TextBox>Salling Price now</TextBox>
              </View>
              <View style={{flex: 1, marginLeft: 20}}>
                <TextInput style={{fontWeight: 'bold'}}>₹NDA</TextInput>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View style={{flex: 1}}>
                <TextBox>Total Investment</TextBox>
              </View>
              <View style={{flex: 1, marginLeft: 20}}>
                <TextInput style={{fontWeight: 'bold'}}>
                  ₹{data?.total_investment}
                </TextInput>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View style={{flex: 1}}>
                <TextBox>Leads</TextBox>
              </View>
              <View style={{flex: 1, marginLeft: 20}}>
                <TextInput style={{fontWeight: 'bold'}}>
                  {data?.total_bids}
                </TextInput>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                // marginBottom:50,
              }}>
              <View style={{flex: 1}}>
                <TextBox>Bid Ammount</TextBox>
              </View>
              <View style={{flex: 2, marginLeft: 20}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Amount"
                  placeholderTextColor={'#666'}
                  keyboardType="numeric"
                  value={amount}
                  caretHidden={true}
                  //   editable={false}
                  style={{
                    paddingHorizontal: 20,
                    borderRadius: 10,
                    backgroundColor:colors.white,
                    borderWidth: 1,
                    fontSize: 12,
                    borderColor: '#E5E5E5',
                    textAlign: 'center',
                    color: '#000',
                    padding: 5,
                  }}
                  onChangeText={text => setAmount(text)}
                />
              </View>
            </View>
          </View>
          {isBid ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
                backgroundColor:colors.white,
                borderColor: '#ddd',
                // borderWidth: 1,
                borderRadius: 25,
                width: '90%',
                height: 40,
                marginVertical: 20,
                marginTop: 20,
                position: 'absolute',
                bottom: 0,
              }}>
              <Loader large />
            </View>
          ) : (
            <TouchableOpacity
              style={{
                backgroundColor: isBid ? colors.gray : colors.primary,
                borderColor: '#ddd',
                // borderWidth: 1,
                borderRadius: 25,
                width: '90%',
                height: 40,
                marginVertical: 20,
                marginTop: 20,
                position: 'absolute',
                bottom: 0,
              }}
              onPress={() => onPressSubmit(item)}
              disabled={isBid}>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'center',
                  // borderWidth: 1,
                  flex:1,
                }}>
                <TextBox
                  style={{fontSize: 18, fontWeight: 'bold', color: 'white'}}>
                  Submit
                </TextBox>
              </View>
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
}
