import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import TextBox from '../Components/textBox';
import {useUserInfo} from '../contexts/userInfo';
import {
  addInvestment,
  saveInvestment,
  getCategories,
  getProjectCategories,
  investHistory,
  getInvestmentEarings,
} from '../api/auth';
import Loader from '../Components/loader';
import Toast from 'react-native-toast-message';
import ConfirmationDialog from '../Components/confirmationDialog';
import {Dropdown} from 'react-native-element-dropdown';
import Card from '../Components/card';
import {colors} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';

export default function Invest(props) {
  const item = props.navigation.getParam('item');
  console.log('Props in Invest ', item);
  // const project_id = item.id;
  const [project_id, setProject_id] = useState(null);
  const category_name = item?.category_name || 'null';
  const project_name = item?.project_name || 'null';
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [isLoading2, setLoading2] = useState(false);
  const [data, setData] = useState([]);
  console.log('project_id in Invest Screen', project_id, phone, mpin);

  const [amount, setAmount] = useState('');

  const [isLoadingHistory, setLoadingHistory] = useState(true);
  const [Hdata, setHData] = useState([]);
  const [isLoadingI, setLoadingI] = useState(true);
  const [dataI, setDataI] = useState([]);
  const getHData = () => {
    investHistory(phone, mpin)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          // setHData([...data.responseData].reverse());
          setHData(data.responseData);
          console.log('Invest History Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Invest History finally bllock');
        setLoadingHistory(false);
      });
  };
  const getIData = () => {
    setLoadingI(true);
    getInvestmentEarings(phone, mpin)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setDataI(data.responseData);
          console.log('Projects Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingI(false);
      });
  };

  useEffect(() => {
    getHData();
    getIData();
  }, []);

  const [CategoryData, setCategoryData] = useState([]);
  const [cat_id, setCat_id] = useState(null);
  const [ProjectCategoryData, setProjectCategoryData] = useState([]);
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  console.log('cat_id is ', cat_id);
  const [isError, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isInvest, setIsInvest] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  function onPressInvest() {
    setError(true);
    setErrorMsg('');
    setIsInvest(true);
    console.log('invest function called', phone, mpin, project_id, amount);
    if (amount === '') {
      Toast.show({
        type: 'error',
        text1: 'Please Enter Amount !',
      });
      setIsInvest(false);
      return;
    } else if (amount < data.min_investment_range) {
      Toast.show({
        type: 'error',
        text1: 'Amount is less to invest .',
      });
      setIsInvest(false);
      return;
    } else if (amount > data.max_investment_range) {
      Toast.show({
        type: 'error',
        text1: 'Amount is more to invest .',
      });
      setIsInvest(false);
      return;
    } else {
      saveInvestment(phone, mpin, project_id, amount)
        .then(data => {
          if (data.status) {
            // const reversed = new Map([...map1].reverse());
            // setData(data.responseData);
            console.log('Projects Data in invest Screen ', data);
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
          setIsInvest(false);
        });
    }
  }

  const getData = () => {
    setLoading(true);
    addInvestment(phone, mpin, project_id)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setData(data.responseData);
          console.log('Projects Data in invest Screen ', data.responseData);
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

  const getCategory = () => {
    setLoading(true);
    getCategories(phone, mpin)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setCategoryData(data.responseData);
          console.log('Categories data is ', data.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  const getProjectByCategory = () => {
    setLoading(true);
    getProjectCategories(phone, mpin, cat_id)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          let sortdata = [];
          data.responseData.map(item => {
            if (item.status == 1) sortdata.push(item);
          });
          setProjectCategoryData(sortdata);
          console.log('ProjectCategories data is ', data.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  useEffect(() => {
    if (item?.id) {
      setProject_id(item.id);
      getData();
    } else {
      getCategory();
    }
  }, []);
  useEffect(() => {
    if (cat_id) {
      getProjectByCategory();
    }
  }, [cat_id]);

  useEffect(() => {
    if (project_id) {
      getData();
    }
  }, [project_id]);
  return (
    <>
      {isLoading2 ? (
        <View
          style={{
            flex: 1,
            width: '100%',
            alignItems: 'center',
            backgroundColor: colors.background,
            justifyContent: 'center',
          }}>
          <Loader large />
        </View>
      ) : (
        <ScrollView
          style={{
            flex: 1,
            width: '100%',
            // alignItems: 'center',
            backgroundColor: colors.background,
          }}>
          <View style={{alignItems: 'center', width: '100%'}}>
            <View style={{alignItems: 'center', marginTop: 30}}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <TextBox style={styles.priceText}>₹</TextBox>
                {!isLoadingI && (
                  <TextBox style={styles.priceText}>
                    {' '}
                    {dataI?.total_investents}
                  </TextBox>
                )}
              </View>
              <TextBox style={{fontSize: 12, color: colors.primary}}>
                INVESTED AMMOUNT
              </TextBox>
            </View>
            <View style={{width: '80%', marginTop: 20}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 10,
                }}>
                <View style={{flex: 1}}>
                  <TextBox style={{color: colors.primary}}>Category</TextBox>
                </View>
                <View style={{flex: 2}}>
                  {item ? (
                    <TextInput
                      selectionColor={colors.primary}
                      placeholder="Select"
                      placeholderTextColor={'#666'}
                      value={category_name}
                      editable={false}
                      style={{
                        paddingHorizontal: 20,
                        borderRadius: 5,
                        backgroundColor: colors.background2,
                        borderWidth: 1,
                        fontSize: 14,
                        borderColor: colors.primary,
                        textAlign: 'center',
                        color: colors.white,
                      }}
                    />
                  ) : (
                    <Dropdown
                      style={[
                        styles.dropdown,
                        isFocus && {borderColor: 'black'},
                      ]}
                      placeholderStyle={{color: colors.background}}
                      selectedTextStyle={{color: colors.background}}
                      inputSearchStyle={{color: colors.background}}
                      itemTextStyle={{color: colors.background}}
                      iconStyle={styles.iconStyle}
                      data={CategoryData}
                      search
                      maxHeight={300}
                      labelField="category_name"
                      valueField="id"
                      placeholder={!isFocus ? 'Select Category' : '...'}
                      searchPlaceholder="Search..."
                      // value={cat_id}
                      onFocus={() => setIsFocus(true)}
                      onBlur={() => setIsFocus(false)}
                      onChange={item => {
                        setCat_id(item.id);
                        setIsFocus(false);
                      }}
                    />
                  )}
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <View style={{flex: 1}}>
                  <Text style={{color: colors.primary}}>Project</Text>
                </View>
                <View style={{flex: 2}}>
                  {item ? (
                    <TextInput
                      selectionColor={colors.primary}
                      placeholder="Select"
                      placeholderTextColor={'#666'}
                      value={project_name}
                      editable={false}
                      style={{
                        paddingHorizontal: 20,
                        borderRadius: 5,
                        backgroundColor: colors.background2,
                        borderWidth: 1,
                        fontSize: 14,
                        borderColor: colors.primary,
                        textAlign: 'center',
                        color: colors.white,
                      }}
                    />
                  ) : (
                    <Dropdown
                      style={[
                        styles.dropdown,
                        isFocus && {borderColor: 'blue'},
                      ]}
                      placeholderStyle={{color: colors.background}}
                      selectedTextStyle={{color: colors.background}}
                      inputSearchStyle={{color: colors.background}}
                      itemTextStyle={{color: colors.background}}
                      iconStyle={styles.iconStyle}
                      data={ProjectCategoryData}
                      search
                      maxHeight={300}
                      labelField="project_name"
                      valueField="id"
                      placeholder={!isFocus ? 'Select Project' : '...'}
                      searchPlaceholder="Search..."
                      value={project_id}
                      onFocus={() => setIsFocus(true)}
                      onBlur={() => setIsFocus(false)}
                      onChange={item => {
                        setProject_id(item.id);
                        setIsFocus(false);
                      }}
                    />
                  )}
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  alignItems: 'flex-end',
                  marginTop: 5,
                }}>
                <Text
                  style={{
                    color: colors.white,
                    fontSize: 16,
                    textDecorationStyle: 'solid',
                    textDecorationLine: 'underline',
                  }}>
                  Min. Investment :
                  <Text style={{color: colors.primary, fontSize: 16}}>
                    {data.min_investment_range}
                  </Text>
                </Text>
              </View>
              {/* <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                alignItems: 'flex-end',
                marginTop: 5,
              }}>
              <Text
                style={{
                  color: '#000',
                  fontSize: 16,
                  textDecorationStyle: 'solid',
                  textDecorationLine: 'underline',
                }}>
                Maximum Investment :
                <Text style={{color: '#f00', fontSize: 16}}>
                  {data.max_investment_range}
                </Text>
              </Text>
            </View> */}
            </View>
            <View style={{width: '80%'}}>
              <TextInput
                selectionColor={colors.primary}
                placeholder="Amount"
                placeholderTextColor={'#666'}
                keyboardType="number-pad"
                value={amount}
                style={{
                  marginTop: 20,
                  paddingVertical: 5,
                  paddingHorizontal: 20,
                  borderRadius: 5,
                  fontSize: 16,
                  borderWidth: 1,
                  borderColor: colors.primary,
                  color: colors.white,
                }}
                onChangeText={text => setAmount(text)}
              />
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
                {isInvest ? (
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
                    onPress={() => setShowDialog(true)}>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      INVEST
                    </TextBox>
                  </TouchableOpacity>
                )}
              </LinearGradient>
            </View>

            <View style={{alignItems: 'center', margin: 10}}>
              <TextBox style={{color: colors.white, fontSize: 12}}>
                Witdraw investment
              </TextBox>
              <TextBox
                onPress={() => {
                  props.navigation.goBack();
                }}
                style={{
                  color: colors.primaryLight,
                  fontWeight: 'bold',
                  fontSize: 14,
                }}>
                Click here
              </TextBox>
            </View>
          </View>
          <View style={{width: '100%'}}>
            <TextBox style={{fontSize: 20, fontWeight: 'bold', margin: 20}}>
              Investment History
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
                    backgroundColor: colors.background,
                  },
                ]}>
                <Loader large />
              </View>
            ) : Hdata.length ? (
              <ScrollView>
                {Hdata.map(item => (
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
                        {item.created_date}
                      </TextBox>
                      <TextBox style={{fontSize: 14, color: colors.white}}>
                        {item.project_name}
                      </TextBox>
                    </View>
                    <View
                      style={{flexDirection: 'column', alignItems: 'center'}}>
                      <TextBox bold style={{fontSize: 16, color: 'green'}}>
                        ₹ {item.amount}
                      </TextBox>
                    </View>
                  </Card>
                ))}
                {console.log('HData is ', Hdata)}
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
          </View>
          <ConfirmationDialog
            visible={showDialog}
            onRequestClose={() => setShowDialog(false)}
            title="Are you sure to invest?"
            onConfirm={() => {
              setShowDialog(false);
              onPressInvest();
            }}
          />
        </ScrollView>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
  },
  container: {
    backgroundColor: colors.white,
    padding: 16,
  },
  dropdown: {
    height: 50,
    borderColor: colors.primary,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: colors.white,
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
    color: colors.white,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: colors.white,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    // backgroundColor:colors.background2,
    // color:colors.white,
    // borderColor:colors.primary
  },
});
