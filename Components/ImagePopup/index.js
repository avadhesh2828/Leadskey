import React from 'react';
import {Image, StyleSheet, TouchableOpacity} from 'react-native';

import PropTypes from 'prop-types';
import PopupView from '../popup';
import {colors, spacing} from '../../constants/appStyles';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';

const ImagePopup = props => (
  <PopupView
    onRequestClose={props.onRequestClose}
    visible={props.visible}
    cardStyle={[
      styles.cardStyle,
      {borderRadius: 20, backgroundColor: 'rgba(0, 0, 0, 0.7)'},
    ]}>
    <TouchableOpacity style={styles.item} onPress={props.onConfirm}>
      <Image
        // source={require('../../assets/banners/banner.png')}
        source={require('../../assets/banners/agentBanner.jpeg')}
        // containerStyle={styles.imageContainer}
        style={{
          width: '100%',
          borderRadius: 20,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        }}
        // parallaxFactor={0.0}
        // {...parallaxProps}
      />
    </TouchableOpacity>

    <TouchableOpacity
      onPress={props.onRequestClose}
      // textStyle={{color: colors.primaryLight}}
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        paddingTop: spacing(5),
        paddingRight: spacing(5),
      }}>
      <MCIcon name="close-circle-outline" size={30} color={colors.white} />
    </TouchableOpacity>
  </PopupView>
);

ImagePopup.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: false,
  showIcon: false,
};

ImagePopup.propTypes = {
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

export default ImagePopup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    width: '100%',
    height: '25%',
    resizeMode: 'contain',
    borderRadius: 50,
    // backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  imageContainer: {
    flex: 1,
    marginBottom: Platform.select({ios: 0, android: 1}), // Prevent a random Android rendering issue
    // backgroundColor: colors.background,
    // borderRadius: 10,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: 'contain',
    borderRadius: 20,
  },
  adTextContainer: {
    position: 'absolute',
    top: spacing(10),
    left: 0,
    backgroundColor: colors.red,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    paddingHorizontal: spacing(5),
    paddingVertical: spacing(3),
  },
  title: {
    color: colors.white,
    fontSize: 10,
  },
  cancelButton: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
});
