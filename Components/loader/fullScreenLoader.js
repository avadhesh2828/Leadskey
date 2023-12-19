import React from 'react';
import {View} from 'react-native';
import Loader from '.';
import styles from './styles';

const FullScreenLoader = props => {
  return (
    <>
      <View style={[styles.container, props.style]}>
        <Loader large />
      </View>
    </>
  );
};

export default FullScreenLoader;
