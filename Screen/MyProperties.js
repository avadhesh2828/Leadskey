import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import TabBar from '../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../Components/textBox';
import Header from '../Components/Header';
import {
  deleteMyProperty,
  getInvestmentEarings,
  getTelecallerProfile,
  myRealestateProjects,
  needTelecaller,
  projectsPriceList,
  reprojectsPriceList,
} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import {
  colors,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  spacing,
  statusColor,
} from '../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Loader from '../Components/loader';

import MyPropertiesItem from './MyPropertiesItem';
import ConfirmationDialog from '../Components/confirmationDialog';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import LinearGradient from 'react-native-linear-gradient';

const realestateProperty = [
  {
    name: 'Vasavi Signature',
    path: require('../assets/icon_images/property1.png'),
    price: '₹ 1.4 Cr - 2.6 Cr',
    propertyOwner: 'Vasavi Group',
    address: 'Hitech City,Hyderabad',
  },
  {
    name: 'Vasavi ',
    path: require('../assets/icon_images/property3.png'),
    price: '₹ 1.4 Cr - 2.6 Cr',
    propertyOwner: 'Vasavi Group',
    address: 'Hitech City,Hyderabad',
  },
  {
    name: 'Vasavi Signature',
    path: require('../assets/icon_images/property3.png'),
    price: '₹ 1.4 Cr - 2.6 Cr',
    propertyOwner: 'Vasavi Group',
    address: 'Hitech City,Hyderabad',
  },
];

export default function MyProperties(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;

  // console.log('User data is ', user);
  const [isLoading, setLoading] = useState(true);

  const [showDialog, setShowDialog] = React.useState(false);

  // let banners_images = [require('../assets/banners/banner01.jpeg'),require('../assets/banners/banner02.jpeg'),require('../assets/banners/banner03.jpeg'),require('../assets/banners/banner01.jpeg'),require('../assets/banners/banner02.jpeg'),require('../assets/banners/banner03.jpeg'),require('../assets/banners/banner02.jpeg'),];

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
  const [showPropertyDialog, setShowPropertyDialog] = useState(false);

  useEffect(() => {
    getData();
    getDataRefetch();
  }, []);

  const getData = () => {
    setLoading(true);
    myRealestateProjects(phone, mpin)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setData(data.responseData?.data);
          console.log('myRealestateProjects', data);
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

  function onPressNavigation(screenName) {
    props.navigation.navigate(screenName);
  }

  const getDataRefetch = () => {
    setLoading(true);
    needTelecaller(phone, mpin)
      .then(data => {
        if (data.status) {
          let Projects = data.responseData?.Projects || [];
          let reProjects = data.responseData?.Real_Estate_Project || [];

          reProjects = reProjects.map(item => ({
            ...item,
            isRealEstate: true,
          }));
          Projects = Projects.map(item => ({
            ...item,
            isRealEstate: false,
          }));
          // setData([...Projects, ...reProjects]);
          console.log('getTelecallingProjects2', data, Projects, reProjects);
          setFilterList([...Projects, ...reProjects]);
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

  const onEditProperty = () => {
    setShowPropertyDialog(false);
    let screen = data[data?.length - 1]?.property_type;
    props.navigation.navigate(screen, {projectId: data[data?.length - 1]?.id});
  };

  const deleteProperties = () => {
    setLoading(true);
    console.log('data are ', phone, mpin, filterList);
    deleteMyProperty(phone, mpin, data[data?.length - 1]?.id)
      .then(data => {
        if (data.status === true) {
          Toast.show({
            type: 'success',
            text1: 'Property Deleted successfully ',
          });
          setShowPropertyDialog(false);
          getData();
        }
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Failed To delete property',
        });
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  console.log('data,,,,,,,,,,,', data);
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
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        colors={['#374158', '#272339', '#374158']}
        style={{
          flex: 5,
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <ScrollView style={{flex: 1, width: '100%'}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 20,
              backgroundColor: colors.background,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}>
              <TouchableOpacity
                onPress={() => {
                  props.navigation.dispatch(
                    StackActions.reset({
                      index: 0,
                      actions: [
                        NavigationActions.navigate({
                          routeName: 'PublisherTabs',
                        }),
                      ],
                    }),
                  );
                }}>
                <Ionicons
                  name="chevron-back-outline"
                  size={30}
                  color={colors.white}
                />
              </TouchableOpacity>
              <Text style={[styles.realstateText, {textAlign: 'center'}]}>
                My Properties
              </Text>
            </View>
            <TouchableOpacity
              style={{
                borderRadius: 30,
                borderColor: colors.background3,
                // borderWidth: 2,
                paddingVertical: 5,
                paddingHorizontal: spacing(15),
              }}
              onPress={() => null}>
              <AntDesign name="exclamationcircleo" size={24} color={'cyan'} />
            </TouchableOpacity>
          </View>

          <View
            style={{
              flexDirection: 'column',
              marginTop: 5,
            }}>
            {data?.length > 0 ? (
              data.map((item, index) => (
                <>
                  <MyPropertiesItem
                    item={item}
                    index={index}
                    navigation={props.navigation}
                    filterList={data[index]}
                    propertyId={data[index]?.id}
                    phone={phone}
                    mpin={mpin}
                    callInit={() => getData()}
                  />
                </>
              ))
            ) : (
              <Text
                style={[
                  styles.hurryText,
                  {
                    fontSize: 18,
                    color: colors.primary,
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                    textAlign: 'center',
                    marginTop: '80%',
                  },
                ]}>
                {'No Properties added'}
              </Text>
            )}
          </View>
        </ScrollView>
        <ConfirmationDialog
          visible={showPropertyDialog}
          confirmText="Complete"
          cancelText="Delete"
          onRequestClose={() => setShowPropertyDialog(false)}
          title="One property pending. complete that or delete to add new one"
          onCancel={() => {
            deleteProperties();
          }}
          onConfirm={() => {
            onEditProperty();
          }}
        />
      </LinearGradient>
      <TouchableOpacity
        style={{
          backgroundColor: colors.background,
          paddingVertical: spacing(10),
          paddingHorizontal: spacing(15),
          justifyContent: 'center',
          alignItems: 'center',
        }}
        onPress={() =>
          data.length > 0 && !data[data?.length - 1]?.image1
            ? setShowPropertyDialog(true)
            : onPressNavigation('AddProperty')
        }>
        <Text style={[styles.realstateText, {fontSize: 14}]}>
          Add New Property
        </Text>
      </TouchableOpacity>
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
