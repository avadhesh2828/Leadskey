import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors, spacing} from '../constants/appStyles';
import TextBox from './textBox';
import McIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import onPressTabNavigation from '../util/navigation';
import {deleteMyProperty, myRealestateProjects} from '../api/auth';
import {useUserInfo} from '../contexts/userInfo';
import ConfirmationDialog from './confirmationDialog';

export default function TabBar(props) {
  let homeColor = props.screen === 'home' ? colors.primary : '#999';
  let walletColor = props.screen === 'wallet' ? colors.primary : '#999';
  let helpColor = props.screen === 'help' ? colors.primary : '#999';
  let profileColor = props.screen === 'profile' ? colors.primary : '#999';
  let addPropertiesColor =
    props.screen === 'addProperties' ? colors.primary : '#999';

  const [propertyData, setPropertyData] = useState([]);
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [showPropertyDialog, setShowPropertyDialog] = useState(false);

  useEffect(() => {
    getPropertyData();
  }, []);

  const getPropertyData = () => {
    // setLoading(true);
    myRealestateProjects(phone, mpin)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setPropertyData(data.responseData);
          console.log('myRealestateProjects', data);
          // setFilterList([...Projects, ...reProjects]);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        // setLoading(false);
      });
  };

  const deleteProperties = () => {
    setShowPropertyDialog(false);
    props?.onAddPropertyPress.navigate('MyProperties');
  };

  const onEditProperty = () => {
    setShowPropertyDialog(false);
    let screen = propertyData[propertyData?.length - 1]?.property_type;
    props?.onAddPropertyPress.navigate(screen, {
      projectId: propertyData[propertyData?.length - 1]?.id,
    });
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        flex: 1,
        width: '100%',
        backgroundColor: colors.background,
        elevation: 10,
      }}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
          onPress={props.onHomePress}>
          <Ionicons name="home" size={24} color={homeColor} />
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
          onPress={props.onWalletPress}>
          <Image
            style={{width: 24, height: 24, tintColor: walletColor}}
            resizeMode="contain"
            source={require('../assets/icon_images/addProduct.png')}
          />
          {/* Golden color for save and earn icon is '#FFD700' */}
          {/* <Ionicons name="ios-clipboard" size={24} color={projectsColor} /> */}
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            position: 'absolute',
            backgroundColor: colors.background,
            height: 64,
            width: 64,
            bottom: 0,
            borderRadius: 32,
            // elevation:5
            // borderColor: '#ddd',
            // borderWidth: 0,
          }}
          onPress={() =>
            propertyData.length > 0 &&
            !propertyData[propertyData?.length - 1]?.image1
              ? setShowPropertyDialog(true)
              : onPressTabNavigation(props?.onAddPropertyPress, 'AddProperty')
          }>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.background,
              height: 60,
              width: 60,
              // bottom: 10,
              borderRadius: 30,
              borderColor: addPropertiesColor,
              borderWidth: 2,
            }}>
            <Image
              style={{width: 20, height: 20}}
              resizeMode="contain"
              source={require('../assets/icon_images/addPropertyTab.png')}
            />
            {/* {props.screen === 'projects' ? (
            <Image
              style={{width: 35, height: 35}}
              source={require('../assets/icon_images/project-management-geruaa.png')}
            />
          ) : (
            <Image
              style={{width: 35, height: 35}}
              source={require('../assets/icon_images/project-management-grey.png')}
            />
          )} */}
            {/* <TextBox
              style={{color: '#FFD700', fontWeight: '500', fontSize:spacing(12)}}>
              {' '}
              Save {'\n'}& Earn
            </TextBox> */}
          </View>
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
          onPress={props.onhelpPress}>
          <Image
            style={{width: 24, height: 24}}
            source={require('../assets/icon_images/addService.png')}
          />
        </TouchableOpacity>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
        <TouchableOpacity
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          }}
          onPress={props.onProfilePress}>
          <Ionicons name="ios-person" size={24} color={profileColor} />
        </TouchableOpacity>
      </View>
      <ConfirmationDialog
        visible={showPropertyDialog}
        confirmText="Complete"
        cancelText="Delete"
        onRequestClose={() => setShowPropertyDialog(false)}
        title="One property pending. complete that or delete to add new one"
        onCancel={() => {
          deleteProperties();
        }}
        onConfirm={() => {
          onEditProperty();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
