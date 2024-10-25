import React, {useEffect, useRef, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import {
  colors,
  fontSize,
  SCREEN_WIDTH,
  spacing,
} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MyProjectElement from '../PostProject/MyProjectElement';
import {useUserInfo} from '../../contexts/userInfo';
import TextBox from '../../Components/textBox';
import LinearGradient from 'react-native-linear-gradient';
import ConfirmationDialog from '../../Components/confirmationDialog';
import LeadsItem from './LeadsItem';
import Loader from '../../Components/loader';
import GlobleStyles from '../../Styles/GlobleStyles';
import Header from '../../Components/Header';
import MyProperties from './MyProperties';
import MyProducts from './MyProducts';
import MyServices from './MyServices';
import onPressTabNavigation from '../../util/navigation';
import {getTelecallEarings} from '../../api/auth';
import {getTotalEarningsWalletBalance} from '../../api/auth';
import MCIcon from 'react-native-vector-icons/MaterialIcons';
import Pressable from 'react-native/Libraries/Components/Pressable/Pressable';
import BottomSheet from '@gorhom/bottom-sheet';
import Contact from '../Contact';
import {Modal} from 'react-native-paper';

export function HeaderTab(props) {
  return props?.selected === props.value ? (
    <LinearGradient
      start={{x: 0, y: 0}}
      end={{x: 0, y: 1}}
      colors={['#96939e', '#2b263e']}
      style={{
        marginTop: 30,
        borderRadius: 5,
        width: '30%',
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
        onPress={value => props?.onPress(value)}>
        <TextBox
          style={{
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 14,
            textAlign: 'center',
          }}>
          {props?.title}
        </TextBox>
      </TouchableOpacity>
    </LinearGradient>
  ) : (
    <TouchableOpacity
      style={{
        marginTop: 30,
        borderRadius: 5,
        width: '30%',
        height: 40,
        alignContent: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#96939e',
      }}
      onPress={value => props?.onPress(value)}>
      <TextBox
        style={{
          color: '#fff',
          fontWeight: 'bold',
          fontSize: 14,
          textAlign: 'center',
        }}>
        {props?.title}
      </TextBox>
    </TouchableOpacity>
  );
}
export default function ShareAndEarnUser(props) {
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const inv_id = user?.inv_id;
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(1);
  const [showCallback, setShowCallback] = useState(false);
  const [data, setData] = useState([
    {
      id: 36,
      project_name: 'FJ online',
      company_name: 'Ras Info Systems',
      estd_year: '02-06-1973',
      website: null,
      ios_link: null,
      android_link: null,
      youtube_link: null,
      facebook_link: null,
      twitter_link: null,
      linkedin_link: null,
      google_business_page: null,
      project_description: null,
      pp_presentation: 'Call Back to shankar rao on 8331878987',
      project_logo: '1656141220_ktm-200-duke - Copy.jpg',
      category_name: 'Food Delivery',
      status: 1,
    },
    {
      id: 36,
      project_name: 'CJ Project',
      company_name: 'Ras Info Systems',
      estd_year: '02-06-1973',
      website: null,
      ios_link: null,
      android_link: null,
      youtube_link: null,
      facebook_link: null,
      twitter_link: null,
      linkedin_link: null,
      google_business_page: null,
      project_description: null,
      pp_presentation: 'Trip request from Venkat rao',
      project_logo: '1656141220_ktm-200-duke - Copy.jpg',
      category_name: 'Food Delivery',
      status: 2,
    },
    {
      id: 36,
      project_name: 'OX Project',
      company_name: 'Ras Info Systems',
      estd_year: '02-06-1973',
      website: null,
      ios_link: null,
      android_link: null,
      youtube_link: null,
      facebook_link: null,
      twitter_link: null,
      linkedin_link: null,
      google_business_page: null,
      project_description: null,
      pp_presentation: 'Send Trip request',
      project_logo: '1656141220_ktm-200-duke - Copy.jpg',
      category_name: 'Food Delivery',
      status: 3,
    },
    {
      id: 36,
      project_name: 'AZ Project',
      company_name: 'Ras Info Systems',
      estd_year: '02-06-1973',
      website: null,
      ios_link: null,
      android_link: null,
      youtube_link: null,
      facebook_link: null,
      twitter_link: null,
      linkedin_link: null,
      google_business_page: null,
      project_description: null,
      pp_presentation: 'Send Buy request',
      project_logo: '1656141220_ktm-200-duke - Copy.jpg',
      category_name: 'Food Delivery',
      status: 4,
    },
  ]);
  const [walletDetails, setWalletDetails] = useState([]);
  const [shareMobile, setShareMobile] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  //   const [item, setSelectedItem] = useState();
  const refRBSheetContact = useRef(null);

  useEffect(() => {
    getWalletDetails();
  }, []);

  const getWalletDetails = () => {
    setLoading(true);
    getTotalEarningsWalletBalance({
      mobile: phone,
      mpin: mpin,
    })
      .then(data => {
        if (data.status) {
          setWalletDetails(data.responseData);
          console.log('Projects Data  ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const onSelectContact = mobile => {
    setShareMobile(mobile);
    setModalVisible(false);
  };

  return (
    <>
      <View
        style={{
          flex: 1,
          width: '100%',
          backgroundColor: colors.background,
          // alignItems: 'center',
          // justifyContent: 'center',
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
              onPressTabNavigation(props.navigation, 'Home');
            }}>
            <Ionicons
              name="chevron-back-outline"
              size={30}
              color={colors.white}
            />
          </TouchableOpacity>
          <Text style={styles.realstateText}>Share & Earn</Text>
        </View>

        <View
          style={{
            margin: 10,
            width: '95%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View
            style={{
              flexDirection: 'row',
              borderRadius: 10,
              backgroundColor: colors.background,
              elevation: 8,
              width: '100%',
              padding: spacing(20),
              marginHorizontal: spacing(20),
              // paddingHorizontal: 5,
              justifyContent: 'space-between',
              alignItems: 'center',
              borderColor: '#fff7',
              borderWidth: 1,
            }}>
            <View
              style={{
                // flexDirection: 'row',

                // paddingHorizontal: 5,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <TextBox style={styles.lableText}>Wallet Balance</TextBox>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <TextBox style={styles.priceText}>
                  ₹{' '}
                  {walletDetails?.wallet_balance
                    ? walletDetails?.wallet_balance
                    : '0'}
                </TextBox>
                <Pressable onPress={() => props.navigation.navigate('Wallet')}>
                  <MCIcon name="arrow-right" size={40} color={colors.green} />
                </Pressable>
              </View>
            </View>
            <Image
              style={{
                width: spacing(40),
                height: spacing(40),
                tintColor: colors.white,
                marginRight: spacing(20),
              }}
              resizeMode="contain"
              source={require('../../assets/icon_images/ruppe.png')}
            />
            <View
              style={{
                // paddingHorizontal: 5,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <TextBox style={styles.lableText}>Tottal Earnings</TextBox>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <TextBox style={styles.priceText}>
                  ₹ {walletDetails?.earnings ? walletDetails?.earnings : '0'}
                </TextBox>
                <Pressable
                  onPress={() =>
                    props.navigation.navigate('TotalSharingsUser')
                  }>
                  <MCIcon name="arrow-right" size={40} color={colors.green} />
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        <View
          style={{
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: 'row',
            paddingHorizontal: spacing(20),
          }}>
          <HeaderTab
            selected={selected}
            value={1}
            onPress={() => setSelected(1)}
            title={'Properties'}
          />
          <HeaderTab
            selected={selected}
            value={2}
            onPress={() => setSelected(2)}
            title={'Products'}
          />
          <HeaderTab
            selected={selected}
            value={3}
            onPress={() => setSelected(3)}
            title={'Services'}
          />
        </View>

        <ScrollView
          style={{
            flex: 1,
            width: '100%',
          }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {loading ? (
              <View style={GlobleStyles.loaderScreen}>
                <Loader large />
              </View>
            ) : data.length ? (
              selected === 1 ? (
                <MyProperties
                  navigation={props?.navigation}
                  shareMobile={shareMobile}
                  setShareMobile={setShareMobile}
                  modalVisible={modalVisible}
                  setModalVisible={setModalVisible}
                />
              ) : selected === 2 ? (
                <MyProducts
                  navigation={props?.navigation}
                  shareMobile={shareMobile}
                  setShareMobile={setShareMobile}
                  modalVisible={modalVisible}
                  setModalVisible={setModalVisible}
                />
              ) : selected === 3 ? (
                <MyServices
                  navigation={props?.navigation}
                  shareMobile={shareMobile}
                  setShareMobile={setShareMobile}
                  modalVisible={modalVisible}
                  setModalVisible={setModalVisible}
                />
              ) : selected === 4 ? (
                <MyProperties
                  navigation={props?.navigation}
                  shareMobile={shareMobile}
                  setShareMobile={setShareMobile}
                  modalVisible={modalVisible}
                  setModalVisible={setModalVisible}
                />
              ) : null
            ) : (
              <View
                style={[
                  styles.container,
                  {
                    justifyContent: 'center',
                    marginTop: 25,
                    height: 300,
                    marginBottom: 50,
                    alignItems: 'center',
                    backgroundColor: colors.background,
                  },
                ]}>
                <Text style={{fontSize: 20, color: colors.white}}>
                  Data not available
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </View>
      {/* <Modal
        animationType="slide"
        // transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
        contentContainerStyle={{
          backgroundColor: colors.background,
          width: '100%',
          height: '100%',
        }}
        style={{
          width: '100%',
          height: '100%',
        }}>
        <Contact
          onSelect={mobile => onSelectContact(mobile)}
          onRequestClose={() => setModalVisible(false)}
        />
      </Modal> */}
    </>
  );
}

const styles = StyleSheet.create({
  ViewStyle: {
    justifyContent: 'center',
    alignContent: 'center',
    // width:SCREEN_WIDTH-40,
  },
  ViewStyle2: {
    // flexDirection: 'row',
    marginVertical: spacing(5),
    justifyContent: 'center',
    alignContent: 'center',
  },
  TextStyle: {
    color: colors.white,
    width: (3 * SCREEN_WIDTH) / 10 - 20,
    paddingVertical: spacing(5),
    fontSize: 16,
    textAlign: 'left',
    marginHorizontal: spacing(20),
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
