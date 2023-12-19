import React from 'react';
import {View, Modal, TouchableOpacity} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';

const PopupView = props => (
  <Modal
    transparent
    visible={props.visible}
    onRequestClose={props.onRequestClose}>
    <TouchableOpacity
      activeOpacity={1}
      onPress={props.onRequestClose}
      style={[styles.container, props.containerStyle]}>
      <TouchableOpacity
        activeOpacity={1}
        style={[styles.cardStyle, props.cardStyle]}>
        {props.children || <View />}
      </TouchableOpacity>
    </TouchableOpacity>
  </Modal>
);

PopupView.propTypes = {
  visible: PropTypes.bool,
  onRequestClose: PropTypes.func,
  containerStyle: PropTypes.object,
  cardStyle: PropTypes.object,
};

export default PopupView;
