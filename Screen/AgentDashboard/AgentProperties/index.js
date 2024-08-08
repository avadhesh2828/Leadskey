import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../../../Components/textBox';
import Header from '../../../Components/Header';
import {
  getAgentProfileDetails,
  getAllListAgentProperties,
  getAuthAgentMyProperties,
  myRealestateProjects,
  needTelecaller,
} from '../../../api/auth';
import {useUserInfo} from '../../../contexts/userInfo';
import {colors, SCREEN_HEIGHT, spacing} from '../../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';

import Loader from '../../../Components/loader';

import AgentPropertiesItem from './AgentPropertiesItem';
import SearchInput from '../../../Components/SearchInput';

const agentsProperty = [
  {
    name: 'Vasavi Signature',
    path: require('../../../assets/icon_images/property1.png'),
    price: '₹ 1.4 Cr - 2.6 Cr',
    propertyOwner: 'Flats',
    address: 'Hitech City,Hyderabad',
    status: 2,
  },
  {
    name: 'Vasavi ',
    path: require('../../../assets/icon_images/property3.png'),
    price: '₹ 1.4 Cr - 2.6 Cr',
    propertyOwner: 'Flats',
    address: 'Hitech City,Hyderabad',
    status: 2,
  },
  {
    name: 'Vasavi Signature',
    path: require('../../../assets/icon_images/property3.png'),
    price: '₹ 1.4 Cr - 2.6 Cr',
    propertyOwner: 'Flats',
    address: 'Hitech City,Hyderabad',
    status: 2,
  },
];

export default function AgentProperties(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;

  // console.log('User data is ', user);
  const [isLoading, setLoading] = useState(true);

  const [showDialog, setShowDialog] = React.useState(false);

  const [data, setData] = useState([]);
  const [filterList, setFilterList] = useState([]);

  const [showDialog2, setShowDialog2] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmText, setConfirmText] = useState('OK');
  const [cancelText, setCancelText] = useState('Cancel');
  const [pay_type, setPay_type] = useState(1);
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);
  const [uploadPopup, setUploadPopup] = useState(false);
  const [selectedItem, setSelectedItem] = useState();
  const [agentsProfile, setProfileAgent] = useState();

  // const [search, setSearch] = useState('');

  useEffect(() => {
    getData();
    getAgentProfileData();
  }, []);

  const getData = () => {
    setLoading(true);
    getAuthAgentMyProperties(phone, mpin)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setData(data.responseData);
          console.log('getAuthAgentMyProperties', data);
          // setFilterList([...Projects, ...reProjects]);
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

  const getAgentProfileData = async tempState => {
    setLoading(true);
    getAgentProfileDetails(phone, mpin)
      .then(async data => {
        console.log('Projects Data<<<<<<', data, tempState);
        if (data.status) {
          setProfileAgent(data?.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  function onPressProject() {
    props.navigation.navigate('MyProjects');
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

  function onPressNavigation(screenName) {
    props.navigation.navigate(screenName);
  }

  return isLoading ? (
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
    <>
      <View
        style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
        {/* <HeaderBackButton {...props} title={'My Properties'} /> */}
        <ScrollView style={{flex: 1, width: '100%'}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              padding: 20,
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
            <Text style={styles.realstateText}>My Properties</Text>

            {/* <TouchableOpacity
              style={{
                borderRadius: 30,
                borderColor: colors.background3,
                borderWidth: 2,
                paddingVertical: 5,
                paddingHorizontal: spacing(15),
              }}
              onPress={() => onPressNavigation('AddProperty')}>
              <Text style={styles.realstateText}>+</Text>
            </TouchableOpacity> */}
          </View>

          <View
            style={{
              flexDirection: 'column',
              marginTop: 5,
            }}>
            {/* <SearchInput
              value={search}
              onChangeText={text => setSearch(text)}
            /> */}
            {data.length > 0 ? (
              data.map((item, index) => (
                <>
                  <AgentPropertiesItem
                    item={item}
                    index={index}
                    navigation={props.navigation}
                    phone={phone}
                    mpin={mpin}
                    agentsProfile={agentsProfile}
                  />
                </>
              ))
            ) : (
              <View
                style={{
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: '50%',
                }}>
                <Ionicons
                  name="home"
                  size={spacing(100)}
                  color={colors.white}
                />
                <Text style={[styles.realstateText, {marginTop: spacing(20)}]}>
                  No Properties Found
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </>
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
    fontSize: 18,
    color: colors.white,

    fontWeight: '600',
    textAlign: 'center',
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
});
