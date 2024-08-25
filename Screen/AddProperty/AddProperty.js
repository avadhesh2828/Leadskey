import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import {processLogin} from '../../Services/RequestService';
import {useUserInfo} from '../../contexts/userInfo';
// import { ActivityIndicator } from "react-native-paper";
import TextBox from '../../Components/textBox';
import {colors, isIos} from '../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import CustomTextInput from '../../Components/CustomTextInput';
import RadioButtonGroup from '../../Components/CustomRadioButtonGroups';
import TabBar from '../../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import Header from '../../Components/Header';
import HeaderProperty from '../../Components/HeaderProperty';
import {addProjectsDetails} from '../../api/auth';
import onPressTabNavigation from '../../util/navigation';

const options = [
  {title: 'Flats', value: 'Flats'},
  {title: 'Open Plots', value: 'OpenPlots'},
  {title: 'Villas', value: 'Villas'},
];
export default function AddProperty(props) {
  const [propertyName, setpropertyName] = useState('');
  const [companyName, setcompanyName] = useState('');
  const [projectId, setProjectId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const {user} = useUserInfo();
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selected, setSelected] = useState(options[0].value);

  const phone = user?.mobile;
  const mpin = user?.mpin;

  const checkValidation = () => {
    if (!propertyName) {
      setError(true);
      setErrorMsg('Please enter property name');
      return false;
    }

    if (!companyName) {
      setError(true);
      setErrorMsg('Please enter  company name');
      return false;
    }

    if (!selected) {
      setError(true);
      setErrorMsg('Please select at least one property');
      return false;
    }
    setError(false);
    return true;
  };

  function onPressNext() {
    console.log('selected', selected, propertyName, companyName);
    const body = {
      mobile: phone,
      mpin: mpin,
      project_name: propertyName,
      company_name: companyName,
      property_type: selected === 'OpenPlots' ? 'Plots' : selected,
    };
    if (checkValidation()) {
      setLoading(true);
      addProjectsDetails(body)
        .then(data => {
          console.log('Projects Data  ', data);
          if (data.status) {
            setProjectId(data?.responseData?.property_id);
            console.log('Projects Data  ', data);
            onPressTabNavigation(
              props.navigation,
              selected === 'OpenPlots' ? 'Plots' : selected,
              {
                projectId: data?.responseData?.property_id,
              },
            );
            // props.navigation.navigate(
            //   selected === 'OpenPlots' ? 'Plots' : selected,
            //   {
            //     projectId: data?.responseData?.property_id,
            //   },
            // );
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }

  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
  }

  function onAddPropertyPress() {
    // props.navigation.dispatch(
    //   StackActions.reset({
    //     index: 0,
    //     actions: [NavigationActions.navigate({routeName: 'AddProperty'})],
    //   }),
    // );
  }
  function onHome2Press() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home2'})],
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

  function onProjectsPress() {
    props.navigation.navigate('Projects');
    // props.navigation.dispatch(
    //   StackActions.reset({
    //     index: 0,
    //     actions: [NavigationActions.navigate({routeName: 'Projects'})],
    //   }),
    // );
  }

  return (
    <>
      <ScrollView
        style={{
          flex: 1,
          width: '100%',
          backgroundColor: colors.background,
          marginTop: -30,
        }}>
        <HeaderProperty {...props} title="My Property" isHome={false} />
        <KeyboardAvoidingView
          style={{
            // alignItems: 'center',
            flex: 1,
            paddingVe: 10,
            justifyContent: 'space-around',
            marginTop: isIos ? 40 : 10,
          }}>
          <View>
            {error && (
              <TextBox
                style={{
                  fontSize: 16,
                  margin: 15,
                  color: '#f00',
                  textAlign: 'center',
                }}>
                {errorMsg}
              </TextBox>
            )}
          </View>

          <View style={{width: '85%', marginHorizontal: 25, marginTop: 10}}>
            {/* <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
              }}>
              <Text style={styles.inpuTitle} numberOfLines={2}>
                Project Name
              </Text>
              <Text
                style={[
                  {
                    color: colors.red,
                    margin: 0,
                    textAlign: 'center',
                    marginVertical: 20,
                  },
                ]}
                numberOfLines={2}>
                *
              </Text>
            </View> */}

            <CustomTextInput
              value={propertyName}
              placeholder={'Project Name'}
              onChangeText={text => setpropertyName(text)}
            />
            {/* <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
              }}>
              <Text style={styles.inpuTitle} numberOfLines={2}>
                Property Seller(Company/Individual)
              </Text>
              <Text
                style={[
                  {
                    color: colors.red,
                    margin: 0,
                    textAlign: 'center,',
                    marginVertical: 20,
                  },
                ]}
                numberOfLines={2}>
                *
              </Text>
            </View> */}
            <CustomTextInput
              value={companyName}
              placeholder={'Property Seller(Company/Individual)'}
              onChangeText={text => setcompanyName(text)}
            />

            <RadioButtonGroup
              title={'Select Property Type'}
              selected={selected}
              setSelected={setSelected}
              options={options}
            />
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
                    onPress={() => onPressNext()}>
                    <TextBox
                      style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                      Next
                    </TextBox>
                  </TouchableOpacity>
                )}
              </LinearGradient>
            </View>

            {/* {loading ? (
            <View style={{marginTop: 30, height: 40}}>
              <ActivityIndicator size={'large'}></ActivityIndicator>
            </View>
          ) : (
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{marginTop: 30, borderRadius: 20}}>
              <TouchableOpacity
                style={{
                  width: 'auto',
                  borderRadius: 5,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  // backgroundColor: colors.primary,
                }}
                onPress={onPressLogin}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                  LOGIN
                </TextBox>
              </TouchableOpacity>
            </LinearGradient>
          )} */}
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
      <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="addProperties"
          onHomePress={() => onPressTabNavigation(props.navigation, 'Home')}
          onProfilePress={() =>
            onPressTabNavigation(props.navigation, 'Profile')
          }
          onWalletPress={() =>
            onPressTabNavigation(props.navigation, 'AddProducts')
          }
          onhelpPress={() =>
            onPressTabNavigation(props.navigation, 'AddServices')
          }
          // onAddPropertyPress={()=>onPressTabNavigation(props.navigation,'AddProperty')}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  inpuTitle: {
    marginLeft: 20,
    marginVertical: 20,
    fontSize: 16,
    color: colors.white,
    fontWeight: '400',
  },
});
