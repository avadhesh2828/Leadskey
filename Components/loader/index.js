import propTypes from 'prop-types';
import React from 'react';
import {ActivityIndicator} from 'react-native';
import {colors} from '../../constants/appStyles';

const Loader = props => {
  let {color, size, large} = props;
  return (
    <ActivityIndicator
      size={large ? 'large' : size}
      color={color}
      style={props.style}
    />
  );
};

Loader.defaultProps = {
  color: colors.primaryLight,
};

Loader.propTypes = {
  color: propTypes.string,
  size: propTypes.string,
  large: propTypes.bool,
};

export default Loader;
