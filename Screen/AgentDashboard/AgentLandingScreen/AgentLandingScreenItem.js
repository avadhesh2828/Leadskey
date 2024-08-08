import React, {useState, useEffect, useRef} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';

import TextBox from '../../../Components/textBox';

import {colors, spacing, statusColor} from '../../../constants/appStyles';

import {
  getProjectSubscriptionPacks,
  getPropertyPrice,
  projectsPriceList,
  reprojectsPriceList,
  uploadComtact,
} from '../../../api/auth';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function AgentLandingScreenItem(props) {
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);

  //   const [item, setSelectedItem] = useState();

  const {item, navigation, filterList, index, phone, mpin} = props;

  useEffect(() => {
    onGetPacks();
  }, []);

  const onGetPacks = () => {
    setLoadingPacks(true);

    getPropertyPrice(phone, mpin, item?.id, item?.property_type)
      .then(data => {
        if (data.status === true) {
          console.log('packs value is ', data.responseData);
          setPacks(data.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingPacks(false);
      });
  };

  return (
    <View
      style={{
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 10,
        marginHorizontal: 20,
        backgroundColor: colors.background2,
        marginVertical: 10,
        shadowColor: colors.black,
        shadowOffset: {width: 10, height: 10},
        shadowOpacity: 1,
        shadowRadius: 5,
      }}>
      <Text style={[styles.hurryText, {fontSize: 14}]} numberOfLines={3}>
        {`${item?.company_name}`}
      </Text>
      <Text
        style={[
          styles.hurryText,
          {fontSize: 16, fontWeight: '500', marginBottom: spacing(5)},
        ]}
        numberOfLines={3}>
        {`${item?.project_name} (${item?.property_type})`}
      </Text>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
        }}>
        <Image
          style={{
            // flex: 1.2,
            width: '55%',
            height: 120,
            borderRadius: 15,
            resizeMode: 'cover',
          }}
          source={
            item?.image1
              ? {
                  uri: `https://myleadskey.com/public/image1/${item?.image1}`,
                }
              : require('../../../assets/icon_images/property1.png')
          }
        />
        <View
          style={{
            flex: 1.2,
            paddingLeft: 10,

            flexDirection: 'column',
          }}>
          <Text style={[styles.hurryText]} numberOfLines={3}>
            {item?.city_name + ',' + item?.state_name}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}>
            <Text style={[styles.hurryText, {fontSize: 12}]} numberOfLines={3}>
              {`₹`}
            </Text>
            <Text
              style={[styles.hurryText, {fontSize: 16, fontWeight: '600'}]}
              numberOfLines={3}>
              {`${packs}`}
            </Text>
            <Text style={[styles.hurryText, {fontSize: 12}]} numberOfLines={3}>
              {`(${item.property_type == 'Plots' ? 'sqyrd' : 'sqfts'})`}
            </Text>
          </View>
          {/* <Text
            style={[styles.hurryText, {fontSize: 12, fontWeight: '600'}]}
            numberOfLines={3}>
            {`Quantity:${item?.quantity}%`}
          </Text> */}

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}>
            <Text style={[styles.hurryText, {fontSize: 12, fontWeight: '600'}]}>
              {`Commission:`}
            </Text>
            <Text style={[styles.hurryText, {fontSize: 16, fontWeight: '600'}]}>
              {`${item?.broker_comm || 0}`}
            </Text>
            <Text style={[styles.hurryText, {fontSize: 12, fontWeight: '600'}]}>
              {`%`}
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: 'row-reverse',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <TouchableOpacity
              style={{
                marginTop: spacing(5),
                width: '60%',
                borderWidth: 2,
                borderColor: colors.gray,
                paddingVertical: spacing(5),
                borderRadius: spacing(10),
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onPress={() => {
                props.navigation.navigate('AgentsPropertiesDetails', {
                  item: item,
                });
              }}>
              <Text
                style={[styles.hurryText, {fontSize: 12, textAlign: 'center'}]}
                numberOfLines={3}>
                {'Add to sale'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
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
    fontSize: 12,
    color: colors.lightGray,

    // fontWeight: '500',
    // paddingVertical: 3,
    // width: '80%',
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
