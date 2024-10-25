import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';

import {SCREEN_HEIGHT, colors, spacing} from '../../../constants/appStyles';

import Loader from '../../../Components/loader';
import FastImage from 'react-native-fast-image';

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
    <TouchableOpacity
      onPress={() => {
        props.navigation.navigate('AgentsDetails', {
          item: item,
          index: index,
          navigation: props.navigation,
          phone: phone,
          mpin: mpin,
        });
      }}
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
        <FastImage
          style={{
            width: spacing(100),
            height: spacing(100),
            borderRadius: 150,
            backgroundColor: colors.white,
          }}
          resizeMode={FastImage.resizeMode.contain}
          source={
            item?.auth_agent_photo
              ? {
                  uri: `https://myleadskey.com/public/authagentPhotos/${item?.auth_agent_photo}`,
                  cache: FastImage.cacheControl.web,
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
