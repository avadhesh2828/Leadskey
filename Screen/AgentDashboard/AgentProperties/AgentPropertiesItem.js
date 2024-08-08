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
import Loader from '../../../Components/loader';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';

export default function AgentPropertiesItem(props) {
  //   const [item, setSelectedItem] = useState();

  const {
    item,
    navigation,
    filterList,
    index,
    phone,
    mpin,
    propertyId,
    agentsProfile,
  } = props;
  const [packs, setPacks] = useState([]);
  const [loadingPacks, setLoadingPacks] = useState(false);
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

  const deleteMyProperty = () => {
    setLoadingPacks(true);
    authAgentPropertyDelete(phone, mpin, item?.id)
      .then(data => {
        if (data.status) {
          props.navigation.navigate('AgentLandingScreen');
        }
        Toast.show({
          type: 'success',
          text1: 'Property Deleted successfully ',
        });
      })
      .catch(er => {
        Toast.show({
          type: 'error',
          text1: 'Failed to Delete Property',
        });
        console.log(er);
      })
      .finally(() => {
        setLoadingPacks(false);
      });
  };

  const downloadImage = async url => {
    const path = RNFS.CachesDirectoryPath + '/property_image.png';

    const base64Image = RNFS.downloadFile({
      fromUrl: url,
      toFile: path,
    })
      .promise.then(async response => {
        if (response.statusCode === 200) {
          const imageFile = await RNFS.readFile(path, 'base64');
          return imageFile;
        } else {
          console.log('Failed to download image');
        }
      })
      .catch(err => {
        console.log(err);
      });
    return base64Image;
  };

  const onShareProperty = async () => {
    const base64Image = await downloadImage(
      item?.image1
        ? `https://myleadskey.com/public/image1/${item?.image1}`
        : 'https://myleadskey.com/public/assets/img/project.jpg',
    );
    const shareOptions = {
      url: `data:image/png;base64,${base64Image}`,
      title: item?.project_name,
      message: `Property Name:- ${item?.project_name} \nLocation :- ${
        item?.acity + ' ' + item?.astate
      } \nProperty Price :- ₹${packs} \nContact Name :- ${
        agentsProfile?.agent_name
      } \nContact No.:- ${phone} `,
    };

    const shareResponse = await Share.open(shareOptions);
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
            flex: 1,
            width: '40%',
            height: 150,
            borderRadius: 25,
          }}
          resizeMode="cover"
          source={
            item?.image1
              ? {
                  uri: `https://myleadskey.com/public/image1/${item?.image1}`,
                }
              : require('../../../assets/icon_images/property1.png')
          }
        />
        <TouchableOpacity
          style={{position: 'absolute', top: 0, left: 0}}
          onPress={() => deleteMyProperty()}>
          <Ionicons name="close-circle-outline" size={25} color={colors.red} />
        </TouchableOpacity>

        <View
          style={{
            flex: 1.2,
            paddingLeft: 10,

            flexDirection: 'column',
          }}>
          <Text style={[styles.hurryText, {fontSize: 16}]} numberOfLines={3}>
            {item?.project_name}
          </Text>

          <Text style={[styles.hurryText, {fontSize: 14}]}>
            {item?.property_type}
          </Text>

          <Text style={[styles.hurryText, {fontSize: 14}]} numberOfLines={3}>
            {'₹' + packs}
          </Text>

          <Text style={[styles.hurryText, {fontSize: 14}]} numberOfLines={3}>
            {item?.acity + ' ' + item?.astate}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            onShareProperty();
          }}>
          <Ionicons
            name="share-social-outline"
            size={25}
            color={colors.white}
          />
        </TouchableOpacity>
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
          color={colors.primary}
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
