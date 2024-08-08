import React, {useEffect, useState} from 'react';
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
  getShareAndEarnPublisherLatest25,
  getShareAndEarnUserReportLatest25,
  getShareAndEarnUserReportProducts,
  getShareAndEarnUserReportProperty,
  getShareAndEarnUserReportServices,
} from '../../../api/auth';
import Loader from '../../../Components/loader';
import {useUserInfo} from '../../../contexts/userInfo';
import NoDataCard from '../../../Components/NoDataCard';
import moment from 'moment/moment';
import SearchInput from '../../../Components/SearchInput';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function TotalSharingsPublisher(props) {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [noData, setNoData] = useState(true);
  const [loading, setLoading] = useState(false);
  const {id, screenName, title} = props.navigation.state.params;
  const {user} = useUserInfo();
  const mobile = user?.mobile;
  const mpin = user?.mpin;
  console.log('propertyId<<<<<<<<', id);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    let body = {};

    body = {
      mobile: mobile,
      mpin: mpin,
    };

    // setLoading(true);
    getShareAndEarnPublisherLatest25(body)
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
      <View>
        <TextBox style={styles.textStyle}>{item?.wa_number}</TextBox>
        <TextBox style={styles.textStyle}>{title}</TextBox>
      </View>
      <TextBox style={styles.textStyle}>
        {moment(item?.created_at).format('DD-MM-YY hh:mm A')}
      </TextBox>

      <View>
        <TextBox style={styles.textStyle}>{'₹' + item?.init_comm}</TextBox>
        <TextBox style={styles.textStyle}>
          {`(${item?.status === 1 ? 'Vistied' : 'Shared'})`}
        </TextBox>
      </View>
    </View>
  );

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      {loading ? <Loader /> : null}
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
        <Text
          style={{
            fontSize: 18,
            color: colors.white,

            fontWeight: '600',
            textAlign: 'center',
            marginLeft: spacing(10),
            marginTop: spacing(3),
          }}>
          Reports (User)
        </Text>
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
                    {'0'}
                    {/* {walletDetails?.wallet_balance
                          ? walletDetails?.wallet_balance
                          : '0'} */}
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
                    {'0'}
                    {/* {walletDetails?.total_telecalling_balance
                          ? walletDetails?.total_telecalling_balance
                          : '0'} */}
                  </TextBox>
                </View>
              </View>
              <View
                style={{
                  // paddingHorizontal: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <TextBox style={styles.lableText}>Earned</TextBox>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <TextBox style={styles.priceText}>
                    ₹{'0'}
                    {/* {walletDetails?.total_telecalling_balance
                          ? walletDetails?.total_telecalling_balance
                          : '0'} */}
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
            <SearchInput
              value={search}
              onChangeText={text => setSearch(text)}
              textInputStyle={{
                width: '85%',
              }}
            />

            <TouchableOpacity
              // onPress={() =>onClickIcon(props.value)}
              style={{alignSelf: 'center'}}>
              <MCIcon name="calendar" size={30} color={colors.white} />
            </TouchableOpacity>
          </View>

          {data && data?.length > 0 ? (
            <FlatList
              data={data}
              keyExtractor={item => item.id}
              renderItem={item => renderRow(item)}
              ListHeaderComponent={() => (
                <View style={styles.row}>
                  <TextBox style={styles.textStyle} bold>
                    {'Phone No.'}
                  </TextBox>
                  <TextBox style={styles.textStyle} bold>
                    {'Date/Time'}
                  </TextBox>
                  <TextBox style={styles.textStyle} bold>
                    {'Earning'}
                  </TextBox>
                </View>
              )}
            />
          ) : (
            <NoDataCard title={'No Data Found'} />
          )}
        </ScrollView>
      </View>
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
    textAlign: 'center',
  },
});
