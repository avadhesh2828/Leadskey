import React from 'react';
import {View, Text, TouchableOpacity, Linking} from 'react-native';

import {colors, SCREEN_WIDTH} from '../constants/appStyles';

export const LinkShareButton = props => {
  const {title, onPress} = props;
  return (
    <TouchableOpacity
      style={{
        paddingHorizontal: 20,
        borderRadius: 10,
        backgroundColor: colors.background3,
        borderWidth: 1,

        borderColor: colors.background,

        color: colors.primaryLight,
        padding: 5,
        margin: 10,
        width: '100%',
      }}
      onPress={() => Linking.openURL('https://myleadskey.com/')}>
      <Text
        style={{
          color: colors.primaryLight,
          fontWeight: '500',
          textAlign: 'left',
          fontSize: 18,
        }}
        numberOfLines={2}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
