import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import {colors, SCREEN_WIDTH, spacing} from '../../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from '../../../Components/textBox';
import GradientButton from '../../../Components/button/gradientButton';
import FeatherIcon from 'react-native-vector-icons/Feather';

export default function OrgainLeadsItem(props) {
  const item = props.item;
  const [isLoading, setLoading] = useState(true);

  const [price, setPrice] = useState('');

  return (
    <View
      style={{
        borderRadius: 10,
        backgroundColor: colors.background2,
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
              width: 100,
              // borderTopLeftRadius: 10,
              // borderBottomLeftRadius: 10,
            }}
            source={require('../../../assets/realestate/image.jpg')}
          />
        </View>
        <View style={{flex: 1, paddingTop: 0}}>
          <Text
            style={{
              color: colors.white,
              fontSize: 16,
              fontWeight: 'bold',
              marginTop: 8,
            }}>
            {item.property_name}
          </Text>
          <Text
            numberOfLines={3}
            style={{
              color: colors.borderGray,
              fontSize: 14,
              marginTop: 8,
              fontWeight: 'bold',
            }}>
            {item.customer_mobile}
            {'\n'}
            {item.customer_name}
          </Text>
          <Text style={{color: colors.borderGray, fontSize: 14, marginTop: 5}}>
            {'No. of Visit: ' + item.no_of_leads}
          </Text>
        </View>
      </View>
      <View
        style={{flexDirection: 'row', alignItems: 'flex-end', marginTop: 10}}>
        <View style={{flex: 1}}>
          <Text
            style={{
              color: colors.white,
              fontSize: 14,
              fontWeight: 'bold',
            }}>
            Requested on : {item.created_at}
          </Text>

          <View
            style={{
              marginTop: 10,
              marginBottom: 5,
              flexDirection: 'row',
              alignItems: 'center',
              flex: 1,
            }}>
            <TouchableOpacity
              style={{alignItems: 'center', flex: 1}}
              onPress={() => {
                Linking.openURL(`tel:${item.customer_mobile}`);
              }}>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: colors.MediumSlateBlue,
                  borderRadius: spacing(10),
                  flexDirection: 'row',
                  paddingVertical: spacing(5),
                  paddingHorizontal: spacing(15),
                  alignItems: 'center',
                }}>
                <FeatherIcon
                  color={colors.MediumSlateBlue}
                  name="phone-call"
                  size={spacing(25)}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
