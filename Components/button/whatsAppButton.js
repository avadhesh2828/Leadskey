import {Linking, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors, spacing} from '../../constants/appStyles';
import TextBox from '../textBox';
import React from 'react';

export default function WhatsAppButton(props) {
  return (
    <TouchableOpacity
      style={{alignItems: 'center'}}
      onPress={() => {
        Linking.canOpenURL(
          `whatsapp://send?phone=${props?.WhatsAppNumber}&text=${props?.WhatsAppMessage}`,
        ).then(supported => {
          if (supported) {
            Linking.openURL(
              props?.WhatsAppNumber
                ? `whatsapp://send?phone=${props?.WhatsAppNumber}&text=${props?.WhatsAppMessage}`
                : 'whatsapp://send?phone=+91000&text=${props?.WhatsAppMessage}',
            );
          } else {
            console.log("Don't know how to open WhatsApp ");
          }
        });
      }}>
      <View
        style={{
          borderWidth: 1,
          borderColor: colors.whatsApp,
          borderRadius: spacing(10),
          flexDirection: 'row',
          paddingVertical: spacing(5),
          paddingHorizontal: spacing(10),
          alignItems: 'center',
        }}>
        <Ionicons color={colors.whatsApp} name="logo-whatsapp" size={20} />
        <TextBox style={{color: colors.whatsApp, fontWeight: 'bold'}}>
          {'  '} Message
        </TextBox>
      </View>
    </TouchableOpacity>
  );
}

WhatsAppButton.defaultProps = {
  //   onPress: () => {},
  WhatsAppNumber: '',
  WhatsAppMessage: 'Hi',
  style: {},
  //   disabled: false,
};
