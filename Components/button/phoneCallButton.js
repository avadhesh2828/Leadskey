import {Linking, Text, TouchableOpacity, View} from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {colors, spacing} from '../../constants/appStyles';
import TextBox from '../textBox';
import React, {useState} from 'react';
import GradientButton from './gradientButton';

export default function PhoneCallButton(props) {
  // console.log('hshjsajsd', props);
  return (
    <TouchableOpacity
      style={{alignItems: 'center'}}
      onPress={() => {
        Linking.openURL(
          props?.mobile ? `tel:+91${props?.mobile}` : 'tel:+91000',
        );
      }}>
      {props?.iconButton ? (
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
            size={20}
          />
        </View>
      ) : (
        <GradientButton
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            ...props.style,
          }}
          onPress={() =>
            Linking.openURL(
              props?.mobile ? `tel:+91${props?.mobile}` : 'tel:+91000',
            )
          }>
          {props.children}
        </GradientButton>
      )}
    </TouchableOpacity>
  );
}

PhoneCallButton.defaultProps = {
  //   onPress: () => {},
  mobile: '',
  style: {},
  iconButton: true,
  //   disabled: false,
};
