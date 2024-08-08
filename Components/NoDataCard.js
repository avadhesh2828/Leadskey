import React from 'react';
import FAIcon from 'react-native-vector-icons/FontAwesome';
import {Image, View} from 'react-native';
import defaultNoDataIcon from '../assets/logo.png';
import {Utils} from './Utils';
import TextBox from './textBox';
import {colors} from '../constants/appStyles';

FAIcon.loadFont();

const NoDataCard = ({title, icon}) => {
  return (
    <View
      style={{
        flex: 1,
        ...Utils.justifyContent('center'),
        ...Utils.alignItems('center'),
        ...Utils.backgroundColor(colors.background3),
        ...Utils.p(16),
        ...Utils.border('1px solid #ddd'),
        ...Utils.m(16),
        ...Utils.borderRadius(8),
      }}
      alignItems="center"
      justifyContent="center">
      <Image
        source={icon ? icon : defaultNoDataIcon}
        resizeMode="contain"
        style={{...Utils.width(250), ...Utils.height(200), ...Utils.mb(16)}}
      />
      <TextBox fontSize={20} fontWeight="bold" color={colors.white}>
        {title ? title : 'No Data Found!!!'}
      </TextBox>
    </View>
  );
};

export default NoDataCard;
