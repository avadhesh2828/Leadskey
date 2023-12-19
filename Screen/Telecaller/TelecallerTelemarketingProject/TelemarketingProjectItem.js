import React, {useState} from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import {colors, SCREEN_WIDTH, spacing} from '../../../constants/appStyles';

import TelemarketingProjectItemRequest from './TelemarketingProjectItemRequest';
import ConfirmationDialog from '../../../Components/confirmationDialog';
import WhatsAppButton from '../../../Components/button/whatsAppButton';
import PhoneCallButton from '../../../Components/button/phoneCallButton';
import getAppConfig from '../../../config/appconfig';

export default function TelemarketingProjectItem(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const item = props.item;
  const [showDialog, setShowDialog] = useState(false);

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
      }}>
      <View style={{width: '100%', flexDirection: 'row'}}>
        <View
          style={{
            marginRight: 15,
            borderTopLeftRadius: 10,
          }}>
          <Image
            style={{
              height: 110,
              width: 100,
              resizeMode: 'contain',
            }}
            source={{
              uri: item?.logo
                ? `${siteBaseUrl}/public/logos/${item?.logo}`
                : `${siteBaseUrl}/public/logos/project.png`,
            }}
            // source={require('../../assets/realestate/image.jpg')}
          />
        </View>
        <View style={{flex: 1, paddingTop: 0}}>
          <Text style={{color: colors.borderGray, fontSize: 14}}>
            {item?.project_type}
          </Text>
          <Text
            style={{
              color: colors.white,
              fontSize: 16,
              fontWeight: 'bold',
              marginTop: 10,
            }}>
            {item?.project_name}
          </Text>
          <Text style={{color: colors.borderGray, fontSize: 14, marginTop: 10}}>
            {item?.company_name}
          </Text>
        </View>
      </View>
      <TelemarketingProjectItemRequest item={item} />

      <ConfirmationDialog
        visible={showDialog}
        confirmText="OK"
        hideCancel={true}
        onRequestClose={() => setShowDialog(false)}
        title="this feature will be updated soon ."
        onConfirm={() => {
          setShowDialog(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
