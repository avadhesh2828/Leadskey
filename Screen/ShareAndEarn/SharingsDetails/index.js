import React, {useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  FlatList,
} from 'react-native';
import {colors, spacing} from '../../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from '../../../Components/textBox';
import {
  getShareAndEarnDetails,
  getShareAndEarnPublisherReportProducts,
  getShareAndEarnPublisherReportProperty,
  getShareAndEarnPublisherReportServices,
  getShareAndEarnUserReportProducts,
  getShareAndEarnUserReportProperty,
  getShareAndEarnUserReportServices,
  shareAndEarnPublisherDateReport,
  shareAndEarnPublisherSummeryReport,
  shareAndEarnUserSummeryReport,
} from '../../../api/auth';
import Loader from '../../../Components/loader';
import {useUserInfo} from '../../../contexts/userInfo';
import NoDataCard from '../../../Components/NoDataCard';
import moment from 'moment/moment';
import SearchInput from '../../../Components/SearchInput';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import DatePicker from 'react-native-date-picker';
import {Calendar} from 'react-native-calendars';
import CalendarPopup from '../../../Components/CalendarPopup';
import BottomSheet from '@gorhom/bottom-sheet';
import {shareAndEarnUserDateReport} from '../../../api/auth';

export default function SharingsDetailsPublisher(props) {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [noData, setNoData] = useState(true);
  const [loading, setLoading] = useState(false);
  const {id, screenName, title} = props.navigation.state.params;
  const [earningsData, setEarningsData] = useState();

  const [visible, setModalVisible] = useState(false);
  const [openFromDate, setOpenFromDate] = useState(false);
  const {user} = useUserInfo();
  const mobile = user?.mobile;
  const mpin = user?.mpin;
  console.log('propertyId<<<<<<<<', id);

  const calendarRef = useRef(null);
  const refRBSheetCalender = useRef(null);
  const [selectedDates, setSelectedDates] = useState({});
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [isFetching, setFetching] = useState(false);

  useEffect(() => {
    getData();
    getEarningDetails();
  }, []);

  const getData = () => {
    let body = {};
    if (screenName === 'properties') {
      body = {
        mobile: mobile,
        mpin: mpin,
        property_id: id,
      };
    } else if (screenName === 'services') {
      body = {
        mobile: mobile,
        mpin: mpin,
        service_id: id,
      };
    } else {
      body = {
        mobile: mobile,
        mpin: mpin,
        product_id: id,
      };
    }
    setLoading(true);
    (screenName === 'properties'
      ? getShareAndEarnPublisherReportProperty(body)
      : screenName === 'services'
      ? getShareAndEarnPublisherReportServices(body)
      : getShareAndEarnPublisherReportProducts(body)
    )
      .then(data => {
        console.log('onCallShareProperty', data);
        if (data?.status) {
          // setData(data.responseData);
          setData(data?.responseData);
          setLoading(false);
        }
      })
      .catch(er => {
        console.log('Toast', er);
        setLoading(false);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  const getEarningDetails = () => {
    let body = {};

    body = {
      mobile: mobile,
      mpin: mpin,
      type:
        screenName === 'properties'
          ? 'realestate'
          : screenName === 'services'
          ? 'service'
          : 'product',
    };

    // setLoading(true);
    shareAndEarnPublisherSummeryReport(body)
      .then(data => {
        console.log('onCallShareProperty', data);
        if (data?.data?.status) {
          // setData(data.responseData);
          setEarningsData(data?.data?.responseData);
          setLoading(false);
        }
      })
      .catch(er => {
        console.log('Toast', er);
        setLoading(false);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  const onFilterData = () => {
    refRBSheetCalender?.current?.close();
    let body = {};

    body = {
      mobile: mobile,
      mpin: mpin,
      type:
        screenName === 'properties'
          ? 'realestate'
          : screenName === 'services'
          ? 'service'
          : 'product',
      from: moment(startDate).format('YYYY-MM-DD'),
      to: moment(endDate).format('YYYY-MM-DD'),
    };

    setLoading(true);
    shareAndEarnPublisherDateReport(body)
      .then(data => {
        console.log('onCallShareProperty', data);
        if (data?.data?.status) {
          // setData(data.responseData);
          setData(data?.data?.responseData);
          setLoading(false);
        }
      })
      .catch(er => {
        console.log('Toast', er);
        setLoading(false);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  const renderRow = ({item}) => (
    <View style={styles.row}>
      <View style={{flex: 2}}>
        <TextBox style={styles.textStyle}>{item?.wa_number}</TextBox>
        {/* <TextBox style={styles.textStyle} numberOfLines={2}>
          {title}
        </TextBox> */}
      </View>
      <View style={{flex: 2}}>
        <TextBox style={[styles.textStyle]} numberOfLines={2}>
          {moment(item?.created_at).format('DD-MM-YY hh:mm A')}
        </TextBox>
      </View>
      <View style={{flex: 1}}>
        <TextBox style={styles.textStyle}>
          {'₹' +
            (item?.status === 1
              ? item?.init_comm + item?.amount
              : item?.init_comm)}
        </TextBox>
        <TextBox style={styles.textStyle}>
          {`(${item?.status === 1 ? 'Vistied' : 'Shared'})`}
        </TextBox>
      </View>
    </View>
  );

  const markSelectedDays = (fromDate, toDate) => {
    const a = moment(fromDate, 'YYYY-MM-DD');
    const b = moment(toDate, 'YYYY-MM-DD');
    let tempSelectedDays = {};
    for (let m = moment(a); m.isSameOrBefore(b); m.add(1, 'days')) {
      const formattedDate = m.format('YYYY-MM-DD');
      tempSelectedDays = {
        ...tempSelectedDays,
        [formattedDate]: {
          color: colors.background3,
          textColor: 'white',
          startingDay: m.isSame(a),
          endingDay: m.isSame(b),
        },
      };
    }

    setSelectedDates(tempSelectedDays);
  };

  const handleDateClicked = date => {
    console.log('date', date);
    if (isFetching) {
      return;
    }

    if (date?.dateString) {
      const {dateString} = date;
      const isBefore = moment(dateString).isBefore(startDate);
      // console.log(dateString, 'isBefore', startDate, isBefore);

      if (!startDate) {
        setStartDate(dateString);
        markSelectedDays(dateString, dateString);
        return;
      }

      if (isBefore) {
        setEndDate(null);
        setStartDate(dateString);
        markSelectedDays(dateString, dateString);
        return;
      }

      if (!endDate) {
        setEndDate(dateString);
        markSelectedDays(startDate, dateString);
        return;
      }

      setEndDate(null);
      setStartDate(dateString);
      markSelectedDays(dateString, dateString);
    }
  };

  const onClear = () => {
    setStartDate(null);
    setEndDate(null);
    getData();
  };

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      {loading ? <Loader /> : null}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: spacing(10),
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            // padding: spacing(10),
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
          <Text
            style={{
              fontSize: 18,
              color: colors.white,

              fontWeight: '600',
              textAlign: 'center',
              marginLeft: spacing(10),
              marginTop: spacing(3),
            }}>
            {`Reports (${title})`}
          </Text>
        </View>
        {/* <TouchableOpacity
          onPress={() => refRBSheetCalender?.current?.expand()}
          style={{alignSelf: 'center'}}>
          <MCIcon name="calendar" size={30} color={colors.white} />
        </TouchableOpacity> */}
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <ScrollView>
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
                <TextBox style={styles.lableText}>Shared</TextBox>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <TextBox style={styles.priceText}>
                    {earningsData?.total_shared
                      ? earningsData?.total_shared
                      : '0'}
                  </TextBox>
                </View>
              </View>
              <View
                style={{
                  // paddingHorizontal: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <TextBox style={styles.lableText}>Vistied</TextBox>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <TextBox style={styles.priceText}>
                    {earningsData?.visited ? earningsData?.visited : '0'}
                  </TextBox>
                </View>
              </View>
              <View
                style={{
                  // paddingHorizontal: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <TextBox style={styles.lableText}>Debited</TextBox>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <TextBox style={styles.priceText}>
                    ₹
                    {earningsData?.total_earnings
                      ? earningsData?.total_earnings
                      : '0'}
                  </TextBox>
                </View>
              </View>
            </View>
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
            }}>
            {/* <SearchInput
              value={search}
              onChangeText={text => setSearch(text)}
              textInputStyle={{
                width: '85%',
              }}
            /> */}
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              marginHorizontal: spacing(10),
            }}>
            {startDate && endDate ? (
              <View
                style={{
                  paddingHorizontal: 20,
                  borderRadius: 10,
                  backgroundColor: colors.background3,
                  // borderWidth: spacing(1),
                  fontSize: 12,
                  borderColor: colors.homeBackground,
                  textAlign: 'left',
                  color: colors.white,
                  padding: 5,
                  margin: 10,
                  width: '80%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <TextBox style={[styles.textStyle, {textAlign: 'center'}]} bold>
                  {`${startDate}-${endDate}`}
                </TextBox>
                <TouchableOpacity
                  onPress={() => onClear()}
                  style={{alignSelf: 'center'}}>
                  <MCIcon name="close" size={20} color={colors.white} />
                </TouchableOpacity>
              </View>
            ) : (
              <Text
                style={{
                  fontSize: 16,
                  color: colors.white,

                  fontWeight: '300',
                  textAlign: 'center',
                  marginLeft: spacing(10),
                  marginTop: spacing(3),
                }}>
                Select Date
              </Text>
            )}
            <TouchableOpacity
              onPress={() => refRBSheetCalender?.current?.expand()}
              style={{alignSelf: 'center'}}>
              <MCIcon name="filter-variant" size={30} color={colors.white} />
            </TouchableOpacity>
          </View>
          {/* <View
            style={{
              flex: 1,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingHorizontal: spacing(20),
              paddingVertical: spacing(10),
            }}>
            <View
              style={{
                flex: 1,
                // justifyContent: 'flex-start',
                // alignItems: 'flex-start',
              }}>
              <TextBox style={styles.dateText}>To Date</TextBox>
              <TouchableOpacity
                style={{
                  // flex: 1,
                  // width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',

                  // paddingHorizontal: spacing(15),
                  // paddingVertical: 5,
                }}
                onPress={() => setOpen(true)}>
                <View style={{marginRight: -30, zIndex: 10, marginTop: -10}}>
                  <Ionicons name="calendar-outline" color="white" size={20} />
                </View>
                <Text
                  style={{
                    paddingHorizontal: 20,
                    borderRadius: 10,
                    backgroundColor: colors.background3,
                    borderWidth: 1,
                    fontSize: 14,
                    borderColor: colors.background3,
                    textAlign: 'left',
                    color: colors.white,
                    paddingHorizontal: 10,
                    paddingLeft: 40,
                    marginTop: spacing(10),
                    marginBottom: spacing(15),
                    paddingVertical: 15,
                    // width: '100%',
                    // flex: 1,
                  }}>
                  {' '}
                  {moment(toDate).format('YYYY-MM-DD')}
                </Text>
                <DatePicker
                  modal
                  mode="date"
                  open={open}
                  // minimumDate={new Date()}
                  date={toDate}
                  onConfirm={date => {
                    setOpen(false);
                    setToDate(date);
                    console.log('date', date, typeof date, toDate);
                  }}
                  onCancel={() => {
                    setOpen(false);
                  }}
                />
              </TouchableOpacity>
            </View>
            <View
              style={{
                flex: 1,
                // justifyContent: 'flex-start',
                // alignItems: 'flex-start',
              }}>
              <TextBox style={styles.dateText}>From Date</TextBox>
              <TouchableOpacity
                style={{
                  // width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',

                  // paddingHorizontal: spacing(15),
                  // paddingVertical: 5,
                }}
                onPress={() => setOpenFromDate(true)}>
                <View style={{marginRight: -30, zIndex: 10, marginTop: -10}}>
                  <Ionicons name="calendar-outline" color="white" size={20} />
                </View>
                <Text
                  style={{
                    paddingHorizontal: 20,
                    borderRadius: 10,
                    backgroundColor: colors.background3,
                    borderWidth: 1,
                    fontSize: 14,
                    borderColor: colors.background3,
                    textAlign: 'left',
                    color: colors.white,
                    paddingHorizontal: 10,
                    paddingLeft: 40,
                    marginTop: spacing(10),
                    marginBottom: spacing(15),
                    paddingVertical: 15,
                    // width: '100%',
                    // flex: 1,
                  }}>
                  {' '}
                  {moment(fromDate).format('YYYY-MM-DD')}
                </Text>
                <DatePicker
                  modal
                  mode="date"
                  open={openFromDate}
                  // minimumDate={new Date()}
                  date={fromDate}
                  onConfirm={date => {
                    setOpenFromDate(false);
                    setFromDate(date);
                    console.log('date', date, typeof date, fromDate);
                  }}
                  onCancel={() => {
                    setOpenFromDate(false);
                  }}
                />
              </TouchableOpacity>
            </View>
          </View> */}
          {data && data?.length > 0 ? (
            <FlatList
              data={data}
              keyExtractor={item => item.id}
              renderItem={item => renderRow(item)}
              style={{paddingBottom: spacing(50)}}
              ListHeaderComponent={() => (
                <View style={styles.row}>
                  <Text style={[styles.textStyle, {flex: 2}]}>
                    {'Phone No.'}
                  </Text>
                  <Text style={[styles.textStyle, {flex: 2}]}>
                    {'Date/Time'}
                  </Text>
                  <Text style={[styles.textStyle, {flex: 1}]}>{'Debited'}</Text>
                </View>
              )}
            />
          ) : (
            <NoDataCard title={'No Services Found'} />
          )}
        </ScrollView>
      </View>
      <BottomSheet
        ref={refRBSheetCalender}
        index={-1}
        enablePanDownToClose={true}
        snapPoints={['60%']}
        containerStyle={{
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          height: 'auto',
          // backgroundColor: refRBSheetCalender?.current
          //   ? colors.transparentBlack
          //   : '',
        }}
        // backgroundStyle={{
        //   backgroundColor: colors.background3,
        // }}
        style={{height: 'auto'}}>
        <CalendarPopup
          calendarRef={calendarRef}
          selectedDates={selectedDates}
          handleDateClicked={date => handleDateClicked(date)}
          visible={visible}
          onRequestClose={() => refRBSheetCalender?.current?.close()}
          onRequestConfirm={() => onFilterData()}
          // maxDate={moment().format('YYYY-MM-DD')}
        />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',

    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing(20),
    paddingVertical: spacing(10),
  },
  leftCol: {},
  textStyle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    // textAlign: 'center',
  },
});
