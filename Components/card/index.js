import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import styles from './styles';

const Card = ({children, style, onPress, disabled}) => {
  let Wrapper = View;
  if (onPress && typeof onPress === 'function') {
    Wrapper = TouchableOpacity;
  }
  return (
    <Wrapper
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
      style={[styles.card, style]}>
      {children}
    </Wrapper>
  );
};

export default Card;
