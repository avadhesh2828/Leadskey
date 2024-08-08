import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';

import TextBox from '../../../Components/textBox';

import {
  SCREEN_HEIGHT,
  colors,
  spacing,
  statusColor,
} from '../../../constants/appStyles';

import {
  authAgentEnquiresDelete,
  authAgentPropertyDelete,
  getProjectSubscriptionPacks,
  getPropertyPrice,
  projectsPriceList,
  reprojectsPriceList,
  uploadComtact,
} from '../../../api/auth';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

import DocumentPicker from 'react-native-document-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';

import FeatherIcon from 'react-native-vector-icons/Feather';

import Loader from '../../../Components/loader';
import {camelCase, upperCase} from 'lodash';
import PhoneCallButton from '../../../Components/button/phoneCallButton';

export default function AuthAgentEnquiriesItem(props) {
  //   const [item, setSelectedItem] = useState();

  const {item, navigation, filterList, index, phone, mpin, propertyId} = props;
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);

  const deleteMyProperty = () => {
    setLoadingPacks(true);
    authAgentEnquiresDelete(phone, mpin, item?.id)
      .then(data => {
        if (data.status) {
          props.navigation.navigate('AgentLandingScreen');
        }
        Toast.show({
          type: 'success',
          text1: 'Buyer Enquiry Deleted successfully ',
        });
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Failed to Delete Buyer Enquiry',
        });
        console.log(er);
      })
      .finally(() => {
        setLoadingPacks(false);
      });
  };

  return loadingPacks ? (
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
    <View
      style={{
        flex: 1,
        paddingVertical: 20,
        paddingHorizontal: 10,
        marginHorizontal: 20,
        backgroundColor: colors.background2,
        marginVertical: 10,
        shadowColor: colors.black,
        shadowOffset: {width: 3, height: 3},
        shadowOpacity: 0.2,
        shadowRadius: 2,
      }}>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
        }}>
        <Image
          style={{
            width: 100,
            height: 100,
            borderRadius: 25,
          }}
          resizeMode="cover"
          source={require('../../../assets/icon_images/userProfile.png')}
        />
        {/* <TouchableOpacity
          style={{position: 'absolute', top: 0, right: 0}}
          onPress={() => deleteMyProperty()}>
          <Ionicons name="close-circle-outline" size={25} color={colors.red} />
        </TouchableOpacity> */}

        <View
          style={{
            flex: 1.2,
            paddingLeft: 10,

            flexDirection: 'column',
          }}>
          <Text style={[styles.hurryText, {fontSize: 16}]} numberOfLines={3}>
            {upperCase(item?.customer_name)}
          </Text>

          <Text style={[styles.hurryText, {fontSize: 14}]}>
            {item?.enquiry_for}
          </Text>

          <Text style={[styles.hurryText, {fontSize: 14}]}>
            {'₹' + item?.price_range}
          </Text>

          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text style={[styles.hurryText, {fontSize: 14}]}>
              {item?.location}
            </Text>
            <TouchableOpacity
              onPress={() => {
                Linking.openURL(
                  item?.mobile ? `tel:+91${item?.mobile}` : 'tel:+91000',
                );
              }}
              style={{
                // width: '30%',
                alignContent: 'center',
                justifyContent: 'center',
                // paddingVertical: 10,
                marginLeft: spacing(10),
              }}>
              <FeatherIcon color={colors.green} name="phone" size={24} />
            </TouchableOpacity>
            {/* <TouchableOpacity
              onPress={() => {
                props.navigation.navigate('AgentsPropertiesDetails', {
                  item: item,
                  index: index,
                  navigation: props.navigation,
                  // filterList: filterList[index],
                  propertyId: propertyId,
                  phone: phone,
                  mpin: mpin,
                });
              }}>
              <Ionicons name="eye" size={30} color={colors.white} />
            </TouchableOpacity> */}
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
