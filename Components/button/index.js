import React from 'react';
// import { TouchableRipple, TextBox, Loader } from '@components';
import styles from './styles';
import {TouchableOpacity, View} from 'react-native';
import TouchableRipple from '../touchableRipple';
import Loader from '../loader';
import {colors} from '../../constants/appStyles';
import {BUTTON_TYPES} from '../../constants/variables';
import TextBox from '../../Components/textBox';
import LinearGradient from 'react-native-linear-gradient';

const Button = props => {
  const style = props.type ? styles[props.type] : {};
  const buttonStyle = {
    ...styles.buttonStyle,
    ...style,
    ...props.style,
  };

  if (props.disabled) {
    buttonStyle.backgroundColor =
      props.disabledBg || buttonStyle.backgroundColor;
    buttonStyle.borderColor = props.disabledBg || buttonStyle.borderColor;
  }

  const textStyle = {
    ...styles.buttonTxt,
    ...(props.type === BUTTON_TYPES.OUTLINED
      ? styles.outlinedButtonTxt
      : styles.primaryButtonTxt),
    ...props.textStyle,
  };
  return (
    <View style={{justifyContent: 'center', alignItems: 'center'}}>
      <TouchableOpacity
        // style={buttonStyle}
        disabled={props.disabled || props.loading}
        onPress={props.onPress}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            // backgroundColor: colors.background,
            borderRadius: 15,
            padding: 5,
            width: 110,
            marginHorizontal: 10,
            paddingHorizontal: 5,
            ...props.gradientStyle,
          }}>
          {props.icon && !props.loading ? (
            <View style={styles.iconView}>{props.icon}</View>
          ) : null}
          {props.loading ? (
            <Loader color={props.loaderColor} />
          ) : (
            <TextBox type="title" style={{...textStyle}}>
              {props.children}
            </TextBox>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </View>
    // <TouchableRipple
    //   rippleContainerBorderRadius={30}
    //   rippleColor={colors.white}
    //   style={buttonStyle}
    //   disabled={props.disabled || props.loading}
    //   onPress={props.onPress}>
    //   {props.icon && !props.loading ? (
    //     <View style={styles.iconView}>{props.icon}</View>
    //   ) : null}
    //   {props.loading ? (
    //     <Loader color={props.loaderColor} />
    //   ) : (
    //     <TextBox type="title" style={{...textStyle}}>
    //       {props.children}
    //     </TextBox>
    //   )}
    // </TouchableRipple>
  );
};

Button.defaultProps = {
  onPress: () => null,
  disabledBg: colors.primaryLight,
  loaderColor: colors.white,
  type: BUTTON_TYPES.PRIMARY,
};

export default Button;
