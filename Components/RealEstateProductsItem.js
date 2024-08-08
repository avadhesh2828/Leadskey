import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {colors, SCREEN_WIDTH, spacing} from '../constants/appStyles';
import onPressTabNavigation from '../util/navigation';
import {getPropertyPrice} from '../api/auth';
import {StyleSheet} from 'react-native';
import {Image} from 'react-native';
import Loader from './loader';
import getAppConfig from '../config/appconfig';

export default function RealEstateProductsItem(props) {
  const {item, phone, mpin} = props;
  const [loadingProject, setLoadingProject] = useState(false);
  const [realestatePriceData, setRealestatePriceData] = useState(0);
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  // useEffect(() => {
  //   getPriceData(item);
  // }, []);

  // const getPriceData = async item => {
  //   setLoadingProject(true);
  //   getPropertyPrice(phone, mpin, item?.id, item?.property_type)
  //     .then(res => {
  //       if (res.status) {
  //         console.log('Projects Price<<<<<<  ', res?.responseData);

  //         setRealestatePriceData(res.responseData);
  //       }
  //     })
  //     .catch(er => {
  //       console.log(er);
  //       console.log('Projects Price<<<<<<  ', 0);
  //       setRealestatePriceData(0);
  //     })
  //     .finally(() => {
  //       setLoadingProject(false);
  //     });
  // };

  return loadingProject ? (
    <View
      style={{
        flexDirection: 'column',
        // justifyContent: 'space-between',
        marginHorizontal: spacing(10),

        width: '30%',
      }}>
      <Loader large />
    </View>
  ) : (
    <TouchableOpacity
      style={{
        flexDirection: 'column',
        // justifyContent: 'space-between',
        marginHorizontal: spacing(10),

        width: spacing(200),
      }}
      onPress={() =>
        onPressTabNavigation(props.navigation, 'ProductsShowCase')
      }>
      <Image
        style={{
          width: '100%',
          height: spacing(120),
          borderRadius: 25,
          backgroundColor: 'white',
        }}
        // resizeMode="contain"
        source={
          item?.image1
            ? {
                uri: `${siteBaseUrl}/public/products/image1/${item?.image1}`,
              }
            : require('../assets/icon_images/property1.png')
        }
      />

      {/* <Text style={[styles.realstateText, {marginTop: 10}]} numberOfLines={2}>
        Starts From : ₹ {realestatePriceData}
      </Text> */}
      <Text
        style={[styles.realstateText, {marginTop: 10, width: spacing(200)}]}
        numberOfLines={1}>
        {item?.product_name?.slice(0, 30)}
      </Text>
      <Text style={styles.hurryText} numberOfLines={2}>
        {item?.category_name}
      </Text>
      <Text style={styles.hurryText} numberOfLines={2}>
        {item?.supplier_name}
      </Text>
      <Text style={styles.hurryText} numberOfLines={2}>
        {item?.sale_type}
      </Text>

      {/* <Text style={[styles.hurryText, {width: '100%'}]} numberOfLines={3}>
        {item?.address + ', ' + item?.city_name}
      </Text> */}
    </TouchableOpacity>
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
    fontSize: 14,
    fontWeight: '300',
    textAlign: 'center',
  },
  telecallerText: {
    fontSize: 18,
    color: colors.primaryLight,

    fontWeight: '400',
    width: '90%',
    paddingLeft: 10,
  },
  languageTab: {
    backgroundColor: colors.background,
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 6,

    // height: 50,

    borderColor: colors.background3,
    borderWidth: 1,
    shadowColor: colors.black,
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  realstateText: {
    fontSize: 16,
    color: colors.black,

    fontWeight: '500',
  },
  hurryText: {
    fontSize: 14,
    color: colors.background3,

    fontWeight: '400',
  },
});
