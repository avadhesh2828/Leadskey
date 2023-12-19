import React, {useState, useEffect} from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import {getBankDetails, updateBankDetails} from '../api/auth';
import Loader from '../Components/loader';
import {useUserInfo} from '../contexts/userInfo';
import Toast from 'react-native-toast-message';
import TextBox from '../Components/textBox';
import {colors, isIos, spacing} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import CustomTextInput from '../Components/CustomTextInput';
import {Dropdown} from 'react-native-element-dropdown';
import CheckboxGroups from '../Components/checkboxGroups';

export default function AgentExperience(props) {
  const {logout, user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);

  const [selectedRadio, setSelectedRadio] = useState([]);
  const [optionsAmenities, setOptionsAmenities] = useState([
    {title: 'Freshers', value: 1, selected: false},
    {title: 'Experience', value: 2, selected: true},
  ]);
  const [years, setYears] = useState('');
  const [properties, setProperties] = useState(['']);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // getBankData();
  }, []);

  const getBankData = () => {
    setLoading(true);
    getBankDetails(phone, mpin)
      .then(data => {
        if (data.status) {
          setBank_ac_no(data.responseData.bank_ac_no);
          setIfsc(data.responseData.ifsc);
          setBank_name(data.responseData.bank_name);
          setBranch_name(data.responseData.branch_name);
          setBank_city(data.responseData.bank_city);
          setBank_state(data.responseData.bank_state);
          console.log('Bank Details of user ', data);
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

  function onSubmit() {
    setErrorMessage('');
    setError(false);
    setUpdating(true);

    if (
      bank_ac_no === '' ||
      ifsc === '' ||
      bank_ac_no === 'null' ||
      ifsc === 'null' ||
      bank_ac_no === 'NULL' ||
      ifsc === 'NULL' ||
      bank_name === '' ||
      branch_name === ''
    ) {
      setErrorMessage('Fill all fields!');
      setError(true);
      setUpdating(false);
      return;
    }
    updateBankDetails(
      phone,
      mpin,
      bank_ac_no,
      ifsc,
      bank_name,
      branch_name,
      bank_city,
      bank_state,
    )
      .then(data => {
        console.log(
          'Bank Details of user ',
          phone,
          mpin,
          bank_ac_no,
          ifsc,
          bank_name,
          branch_name,
          bank_city,
          bank_state,
        );
        if (data.status) {
          Toast.show({
            type: 'success',
            text1: 'Bank Details Updated successfully',
          });
          console.log(
            'Bank update successfully ',
            phone,
            mpin,
            bank_ac_no,
            ifsc,
            bank_name,
            branch_name,
            bank_city,
            bank_state,
          );
          // props.navigation.dispatch(
          //   StackActions.reset({
          //     index: 0,
          //     actions: [NavigationActions.navigate({ routeName: "Profile",params:{} })],
          //   })
          // );
          props.navigation.goBack();
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setUpdating(false);
      });
  }

  return (
    <>
      {loading ? (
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
        <View
          style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
          <KeyboardAvoidingView
            style={{
              alignItems: 'center',
              padding: 10,
              justifyContent: 'space-around',
            }}>
            <CheckboxGroups
              title={'Experience'}
              selected={selectedRadio}
              setSelected={(value, index) => setExperience(value, index)}
              options={optionsAmenities}
            />

            <CustomTextInput
              value={years}
              placeholder={'Years'}
              onChangeText={text => setYears(text)}
            />

            <Text style={styles.inpuTitle} numberOfLines={2}>
              Previous Properties
            </Text>

            <View>
              {properties &&
                properties.map((item, index) => (
                  <View
                    style={{
                      width: '92%',
                      flexDirection: 'row',
                      marginHorizontal: spacing(5),
                    }}>
                    <View>
                      <CustomTextInput
                        value={properties[index]}
                        onChangeText={text => setProperties(text, index)}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                      }}>
                      {properties.length > 1 ? (
                        <TouchableOpacity
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                            alignContent: 'flex-end',
                            // backgroundColor: colors.primary,
                          }}
                          onPress={value => deletepropertiesItem(index)}>
                          <Image
                            style={{
                              width: spacing(30),
                              height: spacing(30),
                              marginHorizontal: 10,
                              // borderRadius: 25,
                              tintColor: colors.white,
                            }}
                            resizeMode="contain"
                            source={require('../assets/icon_images/delete.png')}
                          />
                        </TouchableOpacity>
                      ) : null}
                      {properties.length === index + 1 ? (
                        <TouchableOpacity
                          style={{alignSelf: 'center'}}
                          onPress={() => addproperties()}>
                          <Text
                            style={{
                              fontSize: 30,
                              color: colors.white,
                              fontWeight: '500',
                              textAlign: 'center',
                            }}>
                            +
                          </Text>
                        </TouchableOpacity>
                      ) : null}
                    </View>
                  </View>
                ))}
            </View>

            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{
                marginTop: 30,
                borderRadius: 20,
                width: '40%',
                height: 40,
                alignContent: 'center',
                justifyContent: 'center',
              }}>
              <TouchableOpacity
                style={{
                  width: 'auto',
                  // borderRadius: 5,

                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                // onPress={() => onPressNext()}
              >
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  Next
                </TextBox>
              </TouchableOpacity>
            </LinearGradient>
          </KeyboardAvoidingView>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  inpuTitle: {
    marginLeft: spacing(30),
    fontSize: 18,
    color: colors.white,
    fontWeight: '500',
    width: '100%',
  },
  dropdown: {
    height: 50,
    backgroundColor: colors.background3,
    // backgroundColor: colors.red,
    // borderColor: '#ced4da',
    // borderWidth: 1,
    borderRadius: 10,
    paddingVertical: isIos ? 10 : undefined,
    marginLeft: 5,
    marginRight: 5,
    // marginVertical: 5,
    paddingHorizontal: spacing(30),
    paddingVertical: 5,
    width: '95%',
    marginVertical: spacing(10),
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
    backgroundColor: colors.background3,
  },
});
