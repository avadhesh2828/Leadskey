import React, {useEffect, useState, useRef} from 'react';
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Linking,
  Image,
  ActivityIndicator,
} from 'react-native';
import Loader from '../../Components/loader';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';
import {getTransactionIdWallet, myPostedProjects} from '../../api/auth';
import {
  colors,
  spacing,
  fontSizes,
  fontSize,
  SCREEN_WIDTH,
} from '../../constants/appStyles';
import Card from '../../Components/card';
import Toast from 'react-native-toast-message';
import {v4 as uuidv4} from 'uuid';
import MyProjectElement from './MyProjectElement';
import {Shadow} from 'react-native-shadow-2';
import getAppConfig from '../../config/appconfig';

export default function MyProjects(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const razorpayRef = useRef();
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const inv_id = user?.inv_id;
  const [isLoading, setLoading] = useState(true);

  const [data, setData] = useState([]);
  const [isSubmit, setIsSubmit] = useState(false);

  const getCategory = () => {
    setLoading(true);
    myPostedProjects(phone, mpin)
      .then(data => {
        if (data.status) {
          setData(data.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getCategory();
  }, []);

  function onPressSubmit() {
    Linking.openURL(`${siteBaseUrl}/post-your-project`).catch(err =>
      alert('Error !!!'),
    );
  }

  return (
    <ScrollView style={{backgroundColor: colors.background}}>
      <View
        style={{
          // flex: 1,
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          // backgroundColor:colors.background,
          // justifyContent: 'center',
        }}>
        <View style={{height: 15}}></View>
        <Shadow
          distance={4}
          startColor={'#fff7'}
          // endColor={'#fff0'}
          offset={[0, 0]}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={{
              borderRadius: 25,
              backgroundColor: colors.background2,
              elevation: 8,
              width: (SCREEN_WIDTH * 90) / 100,
              // height: (SCREEN_WIDTH - 100) / 3,
              paddingHorizontal: 5,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => onPressSubmit()}>
            <TextBox
              style={{
                color: colors.white,
                fontSize: 18,
                fontWeight: 'bold',
                padding: 10,
              }}>
              Post your Project on {'\n'} www.traoinvestor.com
            </TextBox>
          </TouchableOpacity>
        </Shadow>

        <View
          style={{
            width: '100%',
            marginTop: 10,
          }}>
          <TextBox style={{fontSize: 18, margin: 10, color: colors.white}}>
            Posted Projects
          </TextBox>
          {isLoading ? (
            <View
              style={[
                styles.container,
                {
                  justifyContent: 'center',
                  marginTop: 25,
                  height: 300,
                  marginBottom: 50,
                  backgroundColor: colors.background,
                },
              ]}>
              <ActivityIndicator size={'large'} color={colors.primary} />
            </View>
          ) : data.length ? (
            <ScrollView>
              <>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    // justifyContent: 'space-between',
                    margin: spacing(10),
                    paddingRight: spacing(40),
                  }}>
                  <View
                    style={{
                      margin: spacing(10),
                      alignItems: 'flex-start',
                    }}>
                    <TextBox
                      style={{fontSize: fontSize(16), color: colors.primary}}
                      bold>
                      Logo
                    </TextBox>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}>
                    <View
                      style={{
                        flex: 1,
                        margin: spacing(10),
                        paddingLeft: spacing(15),
                        alignItems: 'flex-start',
                      }}>
                      <TextBox
                        style={{fontSize: fontSize(16), color: colors.primary}}
                        bold>
                        Name
                      </TextBox>
                    </View>
                    <View
                      style={{
                        flex: 1,
                        margin: spacing(10),
                        alignItems: 'flex-start',
                      }}>
                      <TextBox
                        style={{fontSize: fontSize(16), color: colors.primary}}
                        bold>
                        Category
                      </TextBox>
                    </View>
                    <View
                      style={{
                        flex: 1,
                        margin: spacing(10),
                        alignItems: 'flex-start',
                      }}>
                      <TextBox
                        style={{fontSize: fontSize(16), color: colors.primary}}
                        bold>
                        Status
                      </TextBox>
                    </View>
                  </View>
                </View>
              </>
              {data.map(item => (
                <>
                  <MyProjectElement
                    item={{
                      ...item,
                      isRealEstate: false,
                      posted_by: inv_id,
                    }}
                    refetchData={getCategory}
                    navigation={props.navigation}
                  />
                </>
              ))}
              {console.log('Data is ', data)}
              {/* <View style={{height: 400}}></View> */}
            </ScrollView>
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
              <TextBox style={{fontSize: 20, color: colors.white}}>
                Data not available
              </TextBox>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  container: {
    backgroundColor: 'white',
    padding: 16,
  },
  dropdown: {
    height: spacing(50),
    borderColor: '#E5E5E5',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: spacing(40),
    fontSize: 16,
  },
  textInput: {
    paddingHorizontal: spacing(20),
    borderRadius: spacing(10),
    backgroundColor: 'white',
    borderWidth: spacing(2),
    fontSize: fontSizes.body3,
    borderColor: '#E5E5E5',
    textAlign: 'left',
    color: '#000',
    padding: spacing(5),
  },
});
