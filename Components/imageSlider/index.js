import React from 'react';
import {SliderBox} from 'react-native-image-slider-box';

const ImageSlider = props => {
  return (
    <SliderBox
      resizeMode="contain"
      onCurrentImagePressed={props.onPress}
      ImageComponentStyle={props.style}
      images={props.images}
      autoplay={true}
      circleLoop={true}
      dotStyle={{width: 0, height: 0}}
      // ImageLoader="none"
      imageLoadingColor="#fff"
    />
  );
};
export default ImageSlider;
