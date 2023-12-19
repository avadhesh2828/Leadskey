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

import {authAgentPropertyDelete} from '../../../api/auth';
import {Toast} from 'react-native-toast-message/lib/src/Toast';

import DocumentPicker from 'react-native-document-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Loader from '../../../Components/loader';

export default function RealEstateAgentsItem(props) {
  //   const [item, setSelectedItem] = useState();

  const {item, navigation, filterList, index, phone, mpin, propertyId} = props;

  const [loadingPacks, setLoadingPacks] = useState(false);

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
        paddingVertical: 10,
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
            flex: 1,
            width: '25%',
            height: 120,
            borderRadius: 25,
            backgroundColor: colors.white,
          }}
          resizeMode="cover"
          source={
            item?.auth_agent_photo
              ? {
                  uri: `https://myleadskey.com/public/authagentPhotos/${item?.auth_agent_photo}`,
                }
              : require('../../../assets/icon_images/userProfile.png')
          }
        />
        {/* <TouchableOpacity
          style={{position: 'absolute', top: 0, left: 0}}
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
            {item?.inv_name}
          </Text>

          <Text style={[styles.hurryText, {fontSize: 14}]} numberOfLines={3}>
            {item?.city_name + ',' + item?.state_name}
          </Text>

          <Text style={[styles.hurryText, {fontSize: 14}]} numberOfLines={3}>
            {item?.experience + (item?.experience == '1' ? ' year' : ' years')}
          </Text>
        </View>
        {/* <TouchableOpacity
          onPress={() => {
          Linking.openURL()
          }}>
          <Ionicons
            name="share-social-outline"
            size={25}
            color={colors.white}
          />
        </TouchableOpacity> */}
      </View>

      <View
        style={{
          flex: 1,
          marginTop: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          disabled={item?.status !== 2}
          onPress={() => publishProject(filterList)}>
          <TextBox
            style={{
              fontSize: spacing(18),
              fontWeight: 'bold',
              color: statusColor[item?.status],
            }}>
            {item.status === 0
              ? 'Request Pending'
              : item.status === 1
              ? 'Accepted'
              : item.status === 2
              ? 'Declined'
              : null}
          </TextBox>
        </TouchableOpacity>
        {/* <MaterialCommunityIcons
          color={colors.gold}
          name="share-variant"
          size={30}
        /> */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '20%',
          }}>
          {item.status === 1 ? (
            <TouchableOpacity
              onPress={() => {
                props.navigation.navigate('MyPropertiesAgentsSetting', {
                  item: item,
                  index: index,
                  navigation: props.navigation,
                  // filterList: filterList[index],
                  propertyId: propertyId,
                  phone: phone,
                  mpin: mpin,
                });
              }}>
              <Ionicons
                name="settings-outline"
                size={30}
                color={colors.white}
              />
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('AgentsDetails', {
                item: item,
                index: index,
                navigation: props.navigation,
                phone: phone,
                mpin: mpin,
              });
            }}>
            <Ionicons name="eye" size={30} color={colors.white} />
          </TouchableOpacity>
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
    color: colors.gold,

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
