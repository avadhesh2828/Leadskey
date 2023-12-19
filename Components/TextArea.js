import React from 'react';
import {TextInput} from 'react-native';
import {View, Text, TouchableOpacity, Image} from 'react-native';

import {colors, SCREEN_WIDTH} from '../constants/appStyles';

export const TextArea = props => {
  const {value, placeholder, onChangeText} = props;
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      multiline={true}
      numberOfLines={5}
      style={{
        paddingHorizontal: 20,

        backgroundColor: colors.background,
        borderWidth: 1,

        borderColor: 'skyblue',
        borderStyle: 'dashed',
        color: colors.white,
        fontSize: 16,
        padding: 10,
        margin: 10,
        width: '95%',
        height: 100,
        marginHorizontal: 15,
      }}
    />
  );
};
