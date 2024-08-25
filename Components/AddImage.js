import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';

import {colors, SCREEN_WIDTH, spacing} from '../constants/appStyles';
import DocumentPicker from 'react-native-document-picker';
export const AddImage = props => {
  const {title, onPress, isDisable = false} = props;

  return (
    <TouchableOpacity
      disabled={isDisable}
      style={{
        paddingHorizontal: 20,

        backgroundColor: colors.background,
        borderWidth: 1,

        borderColor: isDisable ? colors.gray : 'skyblue',
        borderStyle: 'dashed',
        color: colors.white,
        paddingVertical: 10,
        marginVertical: spacing(10),
        marginHorizontal: spacing(5),
        width: '30%',
        height: spacing(150),
      }}
      onPress={() => onPress()}>
      <Image
        style={{
          width: 40,
          height: 50,
          alignSelf: 'center',
          resizeMode: 'contain',
          tintColor: isDisable ? colors.gray : 'skyblue',
        }}
        source={require('../assets/icon_images/cloud.png')}
      />
      <Text
        style={{
          fontSize: 14,
          color: isDisable ? colors.gray : colors.white,
          fontWeight: '300',
          textAlign: 'center',
        }}>
        {'Click Here To Upload Images'}
      </Text>
    </TouchableOpacity>
  );
};
