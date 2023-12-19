import {colors, fonts} from '../../constants/appStyles';
import React from 'react';
import {Text} from 'react-native';
import styles from './styles';

const TextBox = props => {
  const style = props.type ? styles[props.type] : {};
  const textStyle = () => {
    return {
      ...styles.textBox,
      ...style,
      color:
        colors[props.color] ||
        props.color ||
        style.color ||
        styles.textBox.color,
      fontWeight: props.bold ? 'bold' : null,
      fontFamily: fonts[props.font],
      textAlign: props.center ? 'center' : 'left',
      ...props.style,
    };
  };
  return (
    <Text {...props} style={textStyle()}>
      {props.children}
    </Text>
  );
};

export default TextBox;
