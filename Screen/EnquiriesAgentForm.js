import React, {useState, useEffect} from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import {NavigationActions, StackActions} from 'react-navigation';
import {
  getAgentProfileDetails,
  getBankDetails,
  getCityList,
  getStateList,
  sendEnquiryRequestToAgent,
  updateAuthAgentProfile,
  updateBankDetails,
} from '../api/auth';
import Loader from '../Components/loader';
import {useUserInfo} from '../contexts/userInfo';
import Toast from 'react-native-toast-message';
import TextBox from '../Components/textBox';
import {colors, isIos, spacing} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import CustomTextInput from '../Components/CustomTextInput';
import {Dropdown} from 'react-native-element-dropdown';
import {ScrollView} from 'react-native-gesture-handler';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ImageCropPicker from 'react-native-image-crop-picker';

export default function EnquiriesAgentForm(props) {
  const propertyTypeList = [
    {label: 'Flats', value: 'Flats'},
    {label: 'Villas', value: 'Villas'},
    {label: 'Plots', value: 'Plots'},
  ];
  const pricesList = [
    {label: '<10 Lakhs ', value: '<10 Lakhs'},
    {label: '10 Lakhs - 20 Lakhs', value: '10 Lakhs - 20 Lakhs'},
    {label: '20 Lakhs - 30 Lakhs', value: '20 Lakhs - 30 Lakhs'},
    {label: '30 Lakhs - 40 Lakhs', value: '30 Lakhs - 40 Lakhs'},
    {label: '40 Lakhs - 50 Lakhs', value: '40 Lakhs - 50 Lakhs'},
    {label: '>50 Lakhs', value: '>50 Lakhs'},
  ];

  const {logout, user} = useUserInfo();
  const params = props.navigation.state.params;
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const {item} = params;
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [agentProfileDetails, setAgentProfileDetails] = useState({
    name: '',
    propertyType: {},
    priceRange: {},
    location: '',
  });

  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [organisation, setOrganisation] = useState(['']);
  const [profilePicture, setProfilePicture] = useState(null);

  const checkValidation = () => {
    const {email, state, city, address, experience} = propertyLocation;
    if (!address) {
      setError(true);
      setErrorMessage('Please enter address');
      return false;
    }
    if (!state) {
      setError(true);
      setErrorMessage('Please select state');
      return false;
    }
    if (!city) {
      setError(true);
      setErrorMessage('Please select city');
      return false;
    }
    if (!pincode) {
      setError(true);
      setErrorMessage('Please enter pincode');
      return false;
    }
    console.log('pincode.split.length <5', pincode.split(''));
    if (pincode.split('').length < 6) {
      setError(true);
      setErrorMessage(' Pincode enter correct pincode');
      return false;
    }
    console.log("pincode.match('^[0-9]*$')", pincode);
    if (isNaN(Number(pincode))) {
      setError(true);
      setErrorMessage('Pincode accepts only number');
      return false;
    }

    if (!village) {
      setError(true);
      setErrorMessage('Please enter village');
      return false;
    }

    // if(!latitude){
    //   setError(true)
    //   setErrorMsg("Please enter latitude")
    //   return false
    // }

    // if(!longitude){
    //   setError(true)
    //   setErrorMsg("Please enter longitude")
    //   return false
    // }

    setError(false);
    return true;
  };

  async function onPressNext() {
    const {name, propertyType, priceRange, location} = agentProfileDetails;

    const body = {
      mobile: phone,
      mpin: mpin,
      customer_name: name,
      property_type: propertyType?.value,
      price_range: priceRange?.value,
      location: location,
    };
    console.log('body, imageData', body);
    // if (checkValidation()) {
    setLoading(true);
    sendEnquiryRequestToAgent(body)
      .then(data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          // setProjectId(data?.responseData);
          console.log('Projects Data  ', data);

          // props.navigation.navigate('AgentBankDetails');

          Toast.show({
            type: 'success',
            text1: 'Request send to agent successfully ',
          });
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
    // }
  }

  const onChangeInput = (key, value) => {
    setAgentProfileDetails({...agentProfileDetails, [key]: value});
  };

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
          style={{
            flex: 1,
            width: '100%',
            paddingHorizontal: 10,
            paddingTop: 20,
            backgroundColor: colors.background,
          }}>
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
            <Text style={styles.realstateText}>
              {' '}
              {`Send Request To ${item?.inv_name || ''}`}
            </Text>
          </View>

          <ScrollView>
            <CustomTextInput
              value={agentProfileDetails?.name}
              placeholder={'Full Name'}
              onChangeText={text => onChangeInput('name', text)}
            />

            <Dropdown
              style={styles.dropdown}
              containerStyle={{
                backgroundColor: colors.white,
              }}
              itemTextStyle={{color: colors.background3}}
              activeColor={colors.background3}
              placeholderStyle={{color: colors.background}}
              selectedTextStyle={{color: colors.background}}
              inputSearchStyle={{color: colors.background}}
              iconStyle={styles.iconStyle}
              // search
              labelField="label"
              valueField="value"
              maxHeight={300}
              // title={'Select state'}
              placeholder={'Select Property Type'}
              value={agentProfileDetails.propertyType}
              onChange={text => {
                console.log('text', text);
                onChangeInput('propertyType', text);
              }}
              data={propertyTypeList}
            />

            <Dropdown
              style={styles.dropdown}
              containerStyle={{
                backgroundColor: colors.white,
              }}
              itemTextStyle={{color: colors.background3}}
              activeColor={colors.background3}
              placeholderStyle={{color: colors.background}}
              selectedTextStyle={{color: colors.background}}
              inputSearchStyle={{color: colors.background}}
              iconStyle={styles.iconStyle}
              // search
              labelField="label"
              valueField="value"
              maxHeight={300}
              // title={'Select state'}
              placeholder={'Select Price Range'}
              value={agentProfileDetails.priceRange}
              onChange={text => {
                console.log('text', text);
                onChangeInput('priceRange', text);
              }}
              data={pricesList}
            />

            <CustomTextInput
              value={agentProfileDetails?.location}
              placeholder={'Property Location'}
              onChangeText={text => onChangeInput('location', text)}
            />

            <View
              style={{
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
              }}>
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
                    onPress={() => onPressNext()}>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      Submit Request
                    </TextBox>
                  </TouchableOpacity>
                )}
              </LinearGradient>
            </View>
          </ScrollView>
          {/* </KeyboardAvoidingView> */}
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  inpuTitle: {
    margin: 10,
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
  realstateText: {
    fontSize: 18,
    color: colors.white,

    fontWeight: '600',
    textAlign: 'center',
    marginLeft: spacing(10),
    marginTop: spacing(3),
  },
});
