import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Linking,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LineChartDraw from '../Components/LineChartDraw';
import RenderHtml from 'react-native-render-html';
import TextBox from '../Components/textBox';
import {colors, SCREEN_WIDTH, spacing} from '../constants/appStyles';
import {initial} from 'lodash';
import {useUserInfo} from '../contexts/userInfo';
import {
  getProject,
  getProjectInvPer,
  addBid,
  buyProjectRequest,
} from '../api/auth';
import Loader from '../Components/loader';
import Header from '../Components/Header';
import CircularProgress from 'react-native-circular-progress-indicator';
import ConfirmationDialog from '../Components/confirmationDialog';
import LinearGradient from 'react-native-linear-gradient';
import getAppConfig from '../config/appconfig';

export default function ProjectDetails(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const item = props.navigation.getParam('item');
  console.log('item in props is ', item);
  const {user} = useUserInfo();
  console.log('user info is ', useUserInfo());

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const inv_id = user?.inv_id;
  const project_id = item.id;
  const [isLoading, setLoading] = useState(false);
  const [isLoading2, setLoading2] = useState(false);
  const [data, setData] = useState([]);
  const [requiredCapital, setRequiredCapital] = useState('');
  const [tot_invest_perc, settot_invest_perc] = useState('');

  const getData = () => {
    setLoading(true);
    getProject(phone, mpin, project_id)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setData(data.responseData);
          setRequiredCapital(
            item?.max_investment_range -
              Number(data.responseData?.tot_invested?.replace(',', '')),
          );
          console.log(
            'Required capital is',
            typeof item?.max_investment_range,
            typeof Number(data.responseData?.tot_invested?.replace(',', '')),
          );
          console.log('Projects Data for invested ', data.responseData['0']);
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
  // const getData2 = () => {
  //   setLoading2(true);
  //   getProjectInvPer(phone, mpin, project_id)
  //     .then(data => {
  //       if (data.status) {
  //         // const reversed = new Map([...map1].reverse());
  //         // setData(data.responseData);

  //         settot_invest_perc(data.responseData.tot_invest_perc);

  //         console.log('Invested Data for invested ', data.responseData);
  //       }
  //     })
  //     .catch(er => {
  //       console.log(er);
  //     })
  //     .finally(() => {
  //       console.log('Projects finally bllock');
  //       setLoading2(false);
  //     });
  // };

  useEffect(() => {
    getData();
    // getData2();
    // if (item?.project_type === 'Sale') getData1();
  }, []);

  // useEffect(() => {
  //   getData1();
  // }, [data?.project_type]);

  const [isLoading1, setLoading1] = useState(false);
  // const [data1, setData1] = useState([]);

  // const getData1 = () => {
  //   setLoading1(true);
  //   addBid(phone, mpin, project_id)
  //     .then(data => {
  //       if (data.status) {
  //         // const reversed = new Map([...map1].reverse());
  //         // setData(data.responseData);
  //         setData1(data.responseData);
  //         console.log(
  //           'capital and Bid for popular Projects ',
  //           data.responseData,
  //         );
  //       }
  //     })
  //     .catch(er => {
  //       console.log(er);
  //     })
  //     .finally(() => {
  //       console.log('Projects finally bllock');
  //       setLoading1(false);
  //     });
  // };

  const {width} = Dimensions.get('screen');

  const source = {
    html: `${item.project_description}`,
  };

  function onInvestPress(item) {
    props.navigation.navigate('Invest', {item});
  }
  function onEditPress(item) {
    Linking.openURL(`${siteBaseUrl}/post-your-project`).catch(err =>
      alert('Error !!!'),
    );
  }

  const [isBuying, setBuying] = useState(false);
  const [buyMsg, setBuyMsg] = useState([]);
  const [showDialog, setShowDialog] = React.useState(false);
  const [title, setTitle] = useState('Are you sure to buy this project ?');
  const [showDialog2, setShowDialog2] = useState(false);

  function onBuyPress(item) {
    setTitle('Are you sure to buy this project ?');
    setShowDialog2(true);
  }

  function onBuy(item) {
    setBuying(true);
    console.log('Buy now data is ', phone, mpin, project_id);
    buyProjectRequest(phone, mpin, project_id)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setBuyMsg(data.message);
          console.log('Buy now api responce ', data);
          setTitle(
            'Your request to buy this product reached us. We will get back to you soon ',
          );
          setShowDialog(true);
        } else {
          setTitle(data?.message);
          setShowDialog(true);
        }
      })
      .catch(er => {
        console.log(er);
        Alert.alert('Server Error !!');
        // setTitle('Server Error !!');
        // setShowDialog2(true);
      })
      .finally(() => {
        console.log('Projects finally block');
        setBuying(false);
      });
  }

  return (
    <>
      <View
        style={{
          // marginTop: 10,
          flexDirection: 'row',
          marginHorizontal: 50,
          // padding: 5,
          position: 'absolute',
          top: -40,
          zIndex: 99999999,
          justifyContent: 'center',
          alignItems: 'center',
          // backgroundColor:colors.background,
          // width:'100%'
        }}>
        <TextBox
          style={{
            flex: 1,
            fontSize: 20,
            fontWeight: 'bold',
            color: colors.white,
          }}>
          {item?.project_name}
        </TextBox>
      </View>

      <View
        style={{
          flex: 1,
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.background,
        }}>
        <ScrollView style={{flex: 1, width: '95%'}}>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 20,
              marginTop: 20,
              backgroundColor: colors.background2,
              borderTopLeftRadius: 40,
              borderTopRightRadius: 40,
            }}>
            <View
              style={{
                margin: 10,
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
                width: 40,
                height: 40,
                borderRadius: 20,
              }}>
              <Image
                style={{width: 40, height: 40, resizeMode: 'cover'}}
                source={{
                  uri: `${siteBaseUrl}/public/logos/${item?.logo}`,
                }}
              />
            </View>
            <View>
              {/* <TextBox style={{fontSize: 12, color: '#999', fontWeight: 'bold'}}>
              Required Capital
            </TextBox> */}
              {/* <View style={{flexDirection: 'row', alignItems: 'center'}}>
                {isLoading || isLoading2 || isLoading1 ? (
                  <Loader />
                ) : item.project_type === 'Sale' ? (
                  <>
                    <TextBox
                      style={{
                        fontSize: 16,
                        fontWeight: 'bold',
                        paddingRight: 5,
                        color: colors.white,
                      }}>
                      Cost : ₹{' '}
                      {Number(item?.base_sale_value) - Number(item?.disc_price)}
                    </TextBox>
                  </>
                ) : (
                  <>
                    <TextBox
                      style={{
                        fontSize: 16,
                        fontWeight: 'bold',
                        paddingRight: 5,
                        color: colors.white,
                      }}>
                      ₹ {item.capital_amount}
                    </TextBox>
                    <Ionicons name="caret-up-outline" size={12} color="green" />
                    <TextBox style={{color: 'green', fontSize: 12}}>
                      {tot_invest_perc}%
                    </TextBox>
                  </>
                )}
              </View> */}
            </View>
          </View>

          {/* <View
          style={{
            flexDirection: 'row',
            paddingHorizontal: 20,
            width: '100%',

            justifyContent: 'space-between',
          }}>
          <View style={{flex: 1, alignItems: 'center', flexDirection: 'row'}}>
            <TextBox style={{fontSize: 10, color: '#999'}}>1Y Highest</TextBox>
            <TextBox
              style={{fontSize: 12, fontWeight: 'bold', paddingHorizontal: 5}}>
              ₹12,01,751.70
            </TextBox>
          </View>
          <View style={{flex: 1, alignItems: 'center', flexDirection: 'row'}}>
            <TextBox style={{fontSize: 10, color: '#999'}}>1Y Lowest</TextBox>
            <TextBox
              style={{fontSize: 12, fontWeight: 'bold', paddingHorizontal: 5}}>
              ₹3,54,346.70
            </TextBox>
          </View>
        </View> */}
          {/* {console.log("item.project_type is",item.project_type)} */}
          {/* {item.project_type === 'Sale' ? null : (
            <View
              style={{
                width: '100%',
                height: 200,
                overflow: 'hidden',
                // padding: 10,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: colors.background2,
              }}>
              {tot_invest_perc === '' ? (
                <CircularProgress
                  key="1"
                  value={0}
                  initialValue={0}
                  maxValue={100}
                  radius={75}
                  activeStrokeWidth={12}
                  activeStrokeColor={colors.primary}
                  inActiveStrokeColor={colors.primaryLight}
                  inActiveStrokeOpacity={0.2}
                  progressValueColor={colors.primary}
                  valueSuffix={'%'}
                />
              ) : (
                <CircularProgress
                  key="2"
                  value={tot_invest_perc}
                  initialValue={tot_invest_perc}
                  maxValue={100}
                  radius={75}
                  activeStrokeWidth={12}
                  activeStrokeColor={colors.primary}
                  inActiveStrokeColor={colors.primaryLight}
                  inActiveStrokeOpacity={0.2}
                  progressValueColor={colors.primary}
                  valueSuffix={'%'}
                />
              )}
            </View>
          )} */}
          {/* Remove on 02.02.2023 */}
          {/* {item.project_type === 'Sale' ? null : (
            <View
              style={{
                width: '100%',

                marginTop: 20,

                alignItems: 'center',
                backgroundColor: colors.background2,
                paddingTop: 10,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  paddingHorizontal: 20,
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%',
                }}>
                <TextBox
                  style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: colors.white,
                  }}>
                  Your Portfolio
                </TextBox>
                <Ionicons
                  name="ios-help-circle-outline"
                  size={20}
                  color="#999"
                />
              </View>
              <View>
                {isLoading ? (
                  item.project_type === 'Sale' ? null : (
                    <View
                      style={{
                        width: '90%',
                        padding: 15,
                        margin: 25,
                        // backgroundColor:colors.background,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Loader large />
                    </View>
                  )
                ) : item.project_type === 'Sale' ? null : (
                  <View
                    style={{
                      flexDirection: 'row',
                      width: '90%',
                      padding: 10,
                      backgroundColor: colors.background,
                      borderRadius: 20,
                      marginVertical: 10,
                    }}>
                    <View
                      style={{
                        flex: 1,
                        margin: 10,
                        padding: 10,
                        // backgroundColor: colors.white,
                      }}>
                      <TextBox style={{fontSize: 14, color: colors.primary}}>
                        Invested
                      </TextBox>
                      <TextBox
                        style={{
                          fontSize: 16,
                          fontWeight: 'bold',
                          color: colors.primary,
                        }}>
                        ₹{data.tot_invested}
                      </TextBox>
                    </View>
                    <View
                      style={{width: 1, backgroundColor: colors.white}}></View>
                    <View
                      style={{
                        flex: 1,
                        margin: 10,
                        padding: 10,
                        // backgroundColor: colors.white,
                      }}>
                      <TextBox
                        style={{
                          fontSize: 14,
                          color: '#999',
                          color: colors.primary,
                        }}>
                        Earned
                      </TextBox>
                      <TextBox
                        style={{
                          fontSize: 16,
                          fontWeight: 'bold',
                          color: colors.primary,
                        }}>
                        ₹{data.tot_earned}
                      </TextBox>
                    </View>
                  </View>
                )}
              </View>
            </View>
          )} */}

          <View
            style={{
              width: '100%',
              flex: 1,
              paddingHorizontal: 20,
              paddingVertical: 10,
              backgroundColor: colors.background2,
            }}>
            <TextBox
              style={{fontSize: 16, fontWeight: 'bold', color: colors.white}}>
              Project Details
            </TextBox>
            <View
              style={{
                marginTop: 10,
                flexDirection: 'row',
                marginHorizontal: 20,
                padding: 5,
              }}>
              <TextBox style={{flex: 1, color: colors.white}}>
                Project :
              </TextBox>
              <TextBox
                style={{flex: 1, paddingHorizontal: 10, color: colors.white}}>
                {item?.project_name}
              </TextBox>
            </View>
            <View
              style={{
                flexDirection: 'row',
                marginHorizontal: 20,
                padding: 5,
              }}>
              <TextBox style={{flex: 1, color: colors.white}}>
                Company :
              </TextBox>
              <TextBox
                style={{flex: 1, paddingHorizontal: 10, color: colors.white}}>
                {item?.company_name}
              </TextBox>
            </View>
            <View
              style={{
                flexDirection: 'row',
                marginHorizontal: 20,
                padding: 5,
              }}>
              <TextBox style={{flex: 1, color: colors.white}}>Since :</TextBox>
              <TextBox
                style={{flex: 1, paddingHorizontal: 10, color: colors.white}}>
                {item?.estd_year}
              </TextBox>
            </View>
            {item.project_type === 'Sale' ? (
              <>
                {/* <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: 20,
                    padding: 5,
                  }}>
                  <TextBox style={{flex: 1, color: colors.white}}>
                    Sale Price :{' '}
                  </TextBox>
                  <TextBox
                    style={{
                      flex: 1,
                      paddingHorizontal: 10,
                      color: colors.white,
                    }}>
                    ₹ {item?.sale_price}
                  </TextBox>
                </View> */}
                <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: 20,
                    padding: 5,
                  }}>
                  <TextBox style={{flex: 1, color: colors.white}}>
                    Discount Price:{' '}
                  </TextBox>
                  <TextBox
                    style={{
                      flex: 1,
                      paddingHorizontal: 10,
                      color: colors.white,
                    }}>
                    ₹ {item?.discount_price}
                  </TextBox>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: 20,
                    padding: 5,
                    paddingTop: 10,
                  }}>
                  <TextBox
                    style={{
                      flex: 1,
                      fontSize: 16,
                      fontWeight: 'bold',
                      // paddingRight: 5,
                      color: colors.green,
                    }}>
                    Capital Amount
                  </TextBox>
                  <TextBox
                    style={{
                      flex: 1,
                      paddingHorizontal: 10,
                      fontSize: 16,
                      fontWeight: 'bold',
                      // paddingRight: 5,
                      color: colors.green,
                    }}>
                    ₹ {item?.sale_price}
                  </TextBox>
                </View>
              </>
            ) : (
              <>
                <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: 20,
                    padding: 5,
                  }}>
                  <TextBox style={{flex: 1, color: colors.white}}>
                    ROI :
                  </TextBox>
                  <TextBox
                    style={{
                      flex: 1,
                      paddingHorizontal: 10,
                      color: colors.white,
                    }}>
                    {item?.roi}%
                  </TextBox>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: 20,
                    padding: 5,
                  }}>
                  <TextBox style={{flex: 1, color: colors.white}}>
                    Invested Months :
                  </TextBox>
                  <TextBox
                    style={{
                      flex: 1,
                      paddingHorizontal: 10,
                      color: colors.white,
                    }}>
                    {item?.tenure}
                  </TextBox>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: 20,
                    padding: 5,
                  }}>
                  <TextBox style={{flex: 1, color: colors.white}}>
                    ROR :
                  </TextBox>
                  <TextBox
                    style={{
                      flex: 1,
                      paddingHorizontal: 10,
                      color: colors.white,
                    }}>
                    {item?.ror}%
                  </TextBox>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: 20,
                    padding: 5,
                  }}>
                  <TextBox style={{flex: 1, color: colors.white}}>
                    Withdrawl after :
                  </TextBox>
                  <TextBox
                    style={{
                      flex: 1,
                      paddingHorizontal: 10,
                      color: colors.white,
                    }}>
                    3 Months
                  </TextBox>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: 20,
                    padding: 5,
                  }}>
                  <TextBox style={{flex: 1, color: colors.white}}>
                    Min. Investment :
                  </TextBox>
                  <TextBox
                    style={{
                      flex: 1,
                      paddingHorizontal: 10,
                      color: colors.white,
                    }}>
                    {item?.min_investment_range}
                  </TextBox>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginHorizontal: 20,
                    padding: 5,
                    paddingTop: 10,
                  }}>
                  <TextBox
                    style={{
                      flex: 1,
                      fontSize: 16,
                      fontWeight: 'bold',
                      // paddingRight: 5,
                      color: colors.green,
                    }}>
                    Capital Amount
                  </TextBox>
                  <TextBox
                    style={{
                      flex: 1,
                      paddingHorizontal: 10,
                      fontSize: 16,
                      fontWeight: 'bold',
                      // paddingRight: 5,
                      color: colors.green,
                    }}>
                    ₹ {item?.capital_amount}
                  </TextBox>
                </View>
              </>
            )}
          </View>

          <View
            style={{
              width: '100%',
              flex: 1,
              paddingHorizontal: 20,
              paddingVertical: 10,
            }}>
            {item?.facebook_link ||
            item?.twitter_link ||
            item?.google_business_page ||
            item?.youtube_link ||
            item?.linkedin_link ||
            item?.website ||
            item?.android_link ||
            item?.ios_link ? (
              <TextBox
                style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: colors.white,
                }}>
                Know more
              </TextBox>
            ) : null}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                width: '100%',
                padding: 10,
              }}>
              {item?.facebook_link ? (
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    overflow: 'hidden',
                    marginHorizontal: 5,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(`${item.facebook_link}`).catch(err => {
                        alert('Please contact developer !');
                        console.log('dev err', err);
                      });
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'cover'}}
                      source={{
                        uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Facebook_logo_%28square%29.png/240px-Facebook_logo_%28square%29.png',
                      }}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}

              {item?.twitter_link ? (
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    overflow: 'hidden',
                    marginHorizontal: 5,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(`${item.twitter_link}`).catch(err => {
                        alert('Please contact developer !');
                        console.log('dev err', err);
                      });
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'cover'}}
                      source={{
                        uri: 'https://cdn-icons-png.flaticon.com/512/124/124021.png',
                      }}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
              {item?.google_business_page ? (
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    overflow: 'hidden',
                    marginHorizontal: 5,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(`${item.google_business_page}`).catch(
                        err => {
                          alert('Please contact developer !');
                          console.log('dev err', err);
                        },
                      );
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'cover'}}
                      source={{
                        uri: 'https://seeklogo.com/images/G/google-logo-71A6AE6011-seeklogo.com.png',
                      }}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
              {item?.youtube_link ? (
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    overflow: 'hidden',
                    marginHorizontal: 5,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(`${item.youtube_link}`).catch(err => {
                        alert('Please contact developer !');
                        console.log('dev err', err);
                      });
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'cover'}}
                      source={{
                        uri: 'https://www.seekpng.com/png/detail/145-1450088_youtube-logo-png-circle.png',
                      }}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
              {item?.linkedin_link ? (
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    overflow: 'hidden',
                    marginHorizontal: 5,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(`${item.linkedin_link}`).catch(err => {
                        alert('Please contact developer !');
                        console.log('dev err', err);
                      });
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'cover'}}
                      source={{
                        uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/LinkedIn_logo_initials.png/768px-LinkedIn_logo_initials.png',
                      }}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
              {item?.website ? (
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    overflow: 'hidden',
                    marginHorizontal: 5,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(`${item.website}`).catch(err => {
                        alert('Please contact developer !');
                        console.log('dev err', err);
                      });
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'cover'}}
                      source={{
                        uri: 'https://i.pinimg.com/736x/0e/18/b4/0e18b4a449d09f42494e0ae062fdb78c.jpg',
                      }}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
              {item?.android_link ? (
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    overflow: 'hidden',
                    marginHorizontal: 5,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(`${item.android_link}`).catch(err => {
                        alert('Please contact developer !');
                        console.log('dev err', err);
                      });
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'cover'}}
                      source={{
                        uri: 'https://images-na.ssl-images-amazon.com/images/I/312rj+xj8EL.png',
                      }}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
              {item?.ios_link ? (
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 30,
                    overflow: 'hidden',
                    marginHorizontal: 5,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Linking.openURL(`${item.ios_link}`).catch(err => {
                        alert('Please contact developer !');
                        console.log('dev err', err);
                      });
                    }}>
                    <Image
                      style={{width: 30, height: 30, resizeMode: 'cover'}}
                      source={{
                        uri: 'https://cdn0.iconfinder.com/data/icons/flat-round-system/512/apple-512.png',
                      }}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
          </View>
          <View
            style={{
              paddingHorizontal: 20,
              paddingVertical: 10,
              width: '100%',
              backgroundColor: colors.background2,
            }}>
            <TextBox
              style={{fontSize: 16, fontWeight: 'bold', color: colors.white}}>
              About Project
            </TextBox>
            <RenderHtml
              contentWidth={width - 20}
              source={source}
              tagsStyles={{
                a: {color: colors.white},
                h1: {color: colors.white},
                h2: {color: colors.white},
                h3: {color: colors.white},
                h4: {color: colors.white},
                p: {color: colors.white},
              }}
            />
            {/* <TextBox style={{ marginTop: 10 }}>

            {item.project_description}
          </TextBox> */}
          </View>
          <View style={{height: 50}}></View>
        </ScrollView>
        {console.log('inv_id and item.posted_by ', inv_id, item?.posted_by)}

        <View
          style={{
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'absolute',
            bottom: 0,
            height: 60,
            paddingHorizontal: '10%',
            paddingVertical: 10,
            backgroundColor: colors.background,
          }}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={['#96939e', '#2b263e']}
            style={{
              borderRadius: 20,
              width: '50%',
              height: 40,
              alignContent: 'center',
              justifyContent: 'center',
            }}>
            {isLoading2 || isLoading || isBuying ? (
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
                onPress={() => {
                  inv_id === item?.posted_by
                    ? onEditPress(item)
                    : item?.project_type === 'Investment'
                    ? onInvestPress(item)
                    : item?.project_type === 'Sale'
                    ? onBuyPress(item)
                    : null;
                }}>
                <TextBox
                  style={{color: '#fff', fontWeight: 'bold', fontSize: 16}}>
                  {inv_id === item?.posted_by
                    ? 'Edit'
                    : item?.project_type === 'Investment'
                    ? 'Invest'
                    : item?.project_type === 'Sale'
                    ? 'Buy now'
                    : 'Error'}
                </TextBox>
              </TouchableOpacity>
            )}
          </LinearGradient>
        </View>

        {/* {inv_id !== item?.posted_by ? (
          <View
            style={{
              // flex: 1,
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
              backgroundColor: colors.background,
              position: 'absolute',
              bottom: 0,
              height: 50,
              flexDirection: 'row',
              paddingHorizontal: '10%',
              paddingVertical: 5,
              // borderTopWidth: 1,
              borderColor: '#ddd',
            }}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                backgroundColor:
                  item?.project_type === 'Sale' ||
                  isLoading ||
                  tot_invest_perc === '100' ||
                  isLoading2
                    ? colors.gray
                    : colors.primary,
                // bottom: 10,
                borderColor: colors.primary,
                // borderWidth: 1,
                borderRadius: 15,
                width: '45%',
              }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                }}
                disabled={
                  item?.project_type === 'Sale' ||
                  isLoading ||
                  tot_invest_perc === '100' ||
                  isLoading2
                }
                onPress={() => onInvestPress(item)}>
                <TextBox
                  style={{fontSize: 18, fontWeight: 'bold', color: 'white'}}>
                  Investment
                </TextBox>
              </TouchableOpacity>
            </LinearGradient>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['#96939e', '#2b263e']}
              style={{
                justifyContent: 'center',
                alignItems: 'flex-end',
                backgroundColor:
                  item?.project_type === 'Investment' || isLoading || isBuying
                    ? colors.gray
                    : colors.primary,
                // bottom: 10,
                borderColor: colors.primary,
                // borderWidth: 1,
                borderRadius: 15,
                width: '45%',
              }}>
              {isBuying ? (
                <View
                  style={{
                    justifyContent: 'center',
                    flex: 1,
                    alignSelf: 'center',
                  }}>
                  <Loader large />
                </View>
              ) : (
                <TouchableOpacity
                  onPress={() => onBuyPress(item)}
                  disabled={
                    item?.project_type === 'Investment' || isLoading || isBuying
                  }
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',

                    // elevation:5
                    // borderColor: '#ddd',
                    // borderWidth: 0,
                  }}>
                  <TextBox
                    style={{fontSize: 18, fontWeight: 'bold', color: 'white'}}>
                    Buy now
                  </TextBox>
                </TouchableOpacity>
              )}
            </LinearGradient>
          </View>
        ) : (
          <View
            style={{
              // flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              backgroundColor: colors.white,
              position: 'absolute',
              bottom: 0,
              height: 50,
              flexDirection: 'row',
              paddingHorizontal: '10%',
              paddingVertical: 5,
              borderTopWidth: 1,
              borderColor: '#ddd',
            }}>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-end',
                backgroundColor: colors.primary,

                // bottom: 10,
                borderColor: '#ddd',
                borderWidth: 1,
                borderRadius: 15,
                width: '45%',
              }}>
              <TouchableOpacity
                onPress={() => {
                  Linking.openURL(
                    `${siteBaseUrl}/post-your-project`,
                  ).catch(err => alert('Error !!!'));
                }}
                // disabled={item?.project_type === 'Investment' || isLoading ||isBuying}
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',

                  // elevation:5
                  // borderColor: '#ddd',
                  // borderWidth: 0,
                }}>
                <TextBox
                  style={{fontSize: 18, fontWeight: 'bold', color: 'white'}}>
                  Edit
                </TextBox>
              </TouchableOpacity>
            </View>
          </View>
        )} */}
        <ConfirmationDialog
          visible={showDialog}
          hideCancel={true}
          showIcon={true}
          confirmText="Ok"
          onRequestClose={() => setShowDialog(false)}
          title={title}
          onConfirm={() => {
            setShowDialog(false);
          }}
        />
        <ConfirmationDialog
          visible={showDialog2}
          hideCancel={false}
          showIcon={false}
          confirmText="Ok"
          cancelText="Cancel"
          onRequestClose={() => setShowDialog2(false)}
          title={title}
          onConfirm={() => {
            onBuy();
            setShowDialog2(false);
          }}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({});
