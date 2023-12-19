import React from 'react';
import {View} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';
import PopupView from '../popup';
import Button from '../button';
import {colors, fontSizes, spacing} from '../../constants/appStyles';
import TextBox from '../textBox';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ConfirmationDialog = props => (
  <PopupView
    onRequestClose={props.onRequestClose}
    visible={props.visible}
    cardStyle={styles.cardStyle}>
    <View style={{padding: spacing(20), backgroundColor: colors.background}}>
      {props.showIcon ? (
        <View style={{alignItems: 'center', justifyContent: 'center'}}>
          <Ionicons
            name="checkmark-circle-outline"
            size={spacing(80)}
            color="green"
          />
          <TextBox
            style={{
              textAlign: 'center',
              fontSize: fontSizes.h2,
              marginBottom: spacing(5),
              color: colors.green,
            }}>
            Thanks
          </TextBox>
        </View>
      ) : null}
      <TextBox
        style={{
          textAlign: 'center',
          fontSize: fontSizes.body1,
          marginBottom: spacing(20),
          color: colors.white,
        }}
        type="body1">
        {props.title}
      </TextBox>
      <View
        style={
          props.hideCancel
            ? {...styles.buttons, justifyContent: 'center'}
            : styles.buttons
        }>
        {!props.hideCancel ? (
          <Button
            onPress={props.onCancel || props.onRequestClose}
            textStyle={{color: colors.primaryLight}}
            style={{...styles.button, ...styles.cancelButton}}>
            {props.cancelText}
          </Button>
        ) : null}
        <Button
          disabled={props.loading}
          loading={props.loading}
          onPress={props.onConfirm}
          gradientStyle={{
            paddingHorizontal: 15,
            width: undefined,
            minWidth: 110,
          }}
          style={
            props.hideCancel
              ? {...styles.button, marginHorizontal: '15%'}
              : styles.button
          }>
          {props.confirmText}
        </Button>
      </View>
    </View>
  </PopupView>
);

ConfirmationDialog.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: false,
  showIcon: false,
};

ConfirmationDialog.propTypes = {
  cancelText: PropTypes.string,
  confirmText: PropTypes.string,
  onRequestClose: PropTypes.func,
  onConfirm: PropTypes.func,
  onCancel: PropTypes.func,
  loading: PropTypes.bool,
  title: PropTypes.string,
  hideCancel: PropTypes.bool,
  showIcon: PropTypes.bool,
};

export default ConfirmationDialog;
