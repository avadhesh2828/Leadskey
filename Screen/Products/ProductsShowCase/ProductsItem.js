import React, {useEffect, useState} from 'react';
import {View, Image, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {colors, SCREEN_WIDTH, spacing} from '../../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from '../../../Components/textBox';
import GradientButton from '../../../Components/button/gradientButton';
import {
  getFlatPrice,
  getOpenlandsPrice,
  getPlotPrice,
  getVillaPrice,
  realEstateDetails,
} from '../../../api/auth';
import getAppConfig from '../../../config/appconfig';

export default function ProductsItem(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const item = props.item;
  const [isLoading, setLoading] = useState(true);
  // const [data, setData] = useState([]);
  // const project_id = item.id;
  const project_id = item?.id;
  const property_type = item?.property_type;
  // const [price, setPrice] = useState('');

  // const getData = () => {
  //   setLoading(true);
  //   realEstateDetails(project_id)
  //     .then(data => {
  //       if (data.status) {
  //         setData(data.responseData);
  //         console.log(
  //           'Real Estate Projects Details in RealEstateProjectItem  ',
  //           data.responseData,
  //         );
  //       }
  //     })
  //     .catch(er => {
  //       console.log(er);
  //     })
  //     .finally(() => {
  //       console.log('Projects finally bllock');
  //       setLoading(false);
  //     });
  // };

  // console.log('RealEstateProjectItem Render', props.item);

  return (
    <View
      style={{
        borderRadius: 10,
        backgroundColor: colors.white,
        marginVertical: 7,
        width: SCREEN_WIDTH - 20,
        paddingRight: 15,
        elevation: 5,
        marginHorizontal: 10,
        padding: 10,
        // flexDirection: 'row',
      }}>
      <View style={{width: '100%', flexDirection: 'row'}}>
        <View
          style={{
            // height: 100,
            // width: 100,
            marginRight: 15,
            borderTopLeftRadius: 10,
          }}>
          <Image
            style={{
              height: 110,
              width: spacing(100),
              // backgroundColor: 'red',
              // borderTopLeftRadius: 10,
              // borderBottomLeftRadius: 10,
            }}
            // source={require('../../../assets/realestate/image.jpg')}
            // resizeMode="contain"
            source={{
              uri: item?.image1
                ? `${siteBaseUrl}/public/products/image1/${item?.image1}`
                : `${siteBaseUrl}/public/assets/img/project.jpg`,
            }}
          />
        </View>
        <View style={{flex: 1, paddingTop: 0}}>
          <View
            style={{
              backgroundColor: colors.primary,
              paddingHorizontal: 10,
              paddingVertical: 5,
              justifyContent: 'center',
              alignItems: 'center',
              position: 'absolute',
              right: -15,
              borderTopLeftRadius: 10,
              borderBottomLeftRadius: 10,
            }}>
            <TextBox type="caption" color={colors.background3}>
              {item.sale_type}
            </TextBox>
          </View>
          <Text
            style={{
              color: colors.background3,
              fontSize: 16,
              fontWeight: 'bold',
              marginTop: 10,
            }}>
            {item.product_name}
          </Text>
          <Text style={{color: colors.background3, fontSize: 14}}>
            {item?.category_name}
          </Text>
          {/* <Text style={{color: colors.background3, fontSize: 14}}>
            {item?.sale_type}
          </Text> */}
          <Text
            numberOfLines={3}
            style={{color: colors.background3, fontSize: 14, marginTop: 10}}>
            {item.supplier_name}
          </Text>
        </View>
      </View>
      <View
        style={{flexDirection: 'row', alignItems: 'flex-end', marginTop: 20}}>
        <View style={{flex: 1}}>
          {item?.starting_price ? (
            <Text
              style={{
                color: colors.background3,
                fontSize: 14,
                fontWeight: 'bold',
                marginTop: 10,
              }}>
              Starts From : ₹ {item?.starting_price}
            </Text>
          ) : null}
          {/* <View
            style={{marginTop: 10, flexDirection: 'row', alignItems: 'center'}}>
            {item?.property_possession ? (
              <Ionicons name="heart-outline" color={colors.background3} />
            ) : null}
            <Text
              style={{color: colors.background3, fontSize: 14, marginLeft: 5}}>
              {item.property_possession}
            </Text>
          </View> */}
        </View>
        <GradientButton style={{alignItems: 'center'}} onPress={props.onPress}>
          <Text style={{color: colors.white, fontWeight: 'bold'}}>
            More Details
          </Text>
        </GradientButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
