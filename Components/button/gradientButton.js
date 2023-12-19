import {TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors, spacing} from '../../constants/appStyles';
import TextBox from '../textBox';
import React from 'react';

export default function GradientButton(props) {
  return (
    <TouchableOpacity onPress={props.onPress} disabled={props.disabled}>
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        colors={
          props.disabled ? ['#8E8E97', '#8E8E97'] : ['#96939e', '#2b263e']
        }
        style={{
          marginRight: 10,
          // backgroundColor: colors.primaryLight,
          borderRadius: 15,
          padding: 8,
          paddingHorizontal: 15,
          flexDirection: 'row',
          ...props.style,
        }}>
        {props.children}
      </LinearGradient>
    </TouchableOpacity>
  );
}

GradientButton.defaultProps = {
  onPress: () => {},
  style: {},
  disabled: false,
};
