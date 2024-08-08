import React from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Easing,
  Image,
  Animated,
} from 'react-native';

const {width, height} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    width,
    height,
    backgroundColor: '#00000060',
    //  backgroundColor: 'rgba(0,0,0, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 16,
    position: 'absolute',
  },
  loaderbackgroundView: {
    backgroundColor: '#EEEEEE',
    // backgroundColor: '#8B0000',
    borderRadius: 16,
    padding: 10,
  },
});

const rotateAnimation = new Animated.Value(0);

const startAnimation = () => {
  Animated.timing(rotateAnimation, {
    toValue: 1,
    duration: 1000,
    useNativeDriver: true,
    easing: Easing.linear,
  }).start(() => {
    rotateAnimation.setValue(0);
    startAnimation();
  });
};

const Loader = () => {
  const spin = rotateAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });
  return (
    <View style={styles.container}>
      <View style={styles.loaderbackgroundView}>
        <Animated.View style={[{transform: [{rotate: spin}]}]}>
          <Image
            source={require('../../assets/logo.png')}
            resizeMode="contain"
            style={{height: 80, width: 80}}
          />
        </Animated.View>
      </View>
    </View>
  );
};
startAnimation();

Loader.propTypes = {};

Loader.defaultProps = {};

export default Loader;
