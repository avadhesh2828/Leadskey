import React, {useState} from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';
import PopupView from '../popup';
import Button from '../button';
import {colors, fontSizes, spacing} from '../../constants/appStyles';
import TextBox from '../textBox';
import {RadioButton} from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';

const SelectionDialog = props => {
  const [checked, setChecked] = useState('first');
  return (
    <PopupView
      onRequestClose={props.onRequestClose}
      visible={props.visible}
      cardStyle={styles.cardStyle}>
      <View style={{padding: spacing(20), backgroundColor: colors.background}}>
        {props.showIcon ? (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <View
              style={{
                justifyContent: 'flex-end',
                alignItems: 'flex-end',
                // backgroundColor: 'red',
                width: '100%',
              }}>
              <TouchableOpacity
                onPress={props.onCancel || props.onRequestClose}>
                <Ionicons
                  color={colors.primary}
                  name="close-circle-outline"
                  size={30}
                />
                {/* <TextBox style={{color: colors.white}}> X </TextBox> */}
              </TouchableOpacity>
            </View>
            <View style={{position: 'absolute', top: spacing(-100)}}>
              <Image
                style={{width: spacing(120), height: spacing(120)}}
                resizeMode="center"
                source={require('../../assets/logo.png')}
              />
            </View>

            <View
              style={{
                flexDirection: 'column',
                width: '70%',
                height: 100,
                marginVertical: 20,
              }}>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <RadioButton
                  value="first"
                  uncheckedColor={colors.primary}
                  color={colors.primary}
                  status={checked === 'first' ? 'checked' : 'unchecked'}
                  onPress={() => setChecked('first')}
                />
                <Text
                  style={{
                    color: colors.white,
                    fontSize: spacing(28),
                    paddingLeft: spacing(5),
                  }}>
                  Telecaller
                </Text>
              </View>
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <RadioButton
                  value="second"
                  uncheckedColor={colors.primary}
                  color={colors.primary}
                  status={checked === 'second' ? 'checked' : 'unchecked'}
                  onPress={() => setChecked('second')}
                />
                <Text
                  style={{
                    color: colors.white,
                    fontSize: spacing(28),
                    paddingLeft: spacing(5),
                  }}>
                  Publisher
                </Text>
              </View>
            </View>

            {/* <TextBox
            style={{
              textAlign: 'center',
              fontSize: fontSizes.h2,
              marginBottom: spacing(5),
              color: colors.white,
            }}>
            Telecaller
          </TextBox> */}
          </View>
        ) : null}
        {/* <TextBox
        style={{
          textAlign: 'center',
          fontSize: fontSizes.body1,
          marginBottom: spacing(20),
          color: colors.white,
        }}
        type="body1">
        {props.title}
      </TextBox> */}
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
            onPress={() => props.onConfirm(checked)}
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
};

SelectionDialog.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: false,
  showIcon: false,
};

SelectionDialog.propTypes = {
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

export default SelectionDialog;
