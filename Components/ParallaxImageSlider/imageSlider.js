import React, {useRef, useState, useEffect} from 'react';
import Carousel, {ParallaxImage} from 'react-native-snap-carousel';
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {colors} from '../../constants/appStyles';

const banners_images = [
  {path: require('../../assets/banners/banner01.png')},
  {path: require('../../assets/banners/banner02.png')},
  {path: require('../../assets/banners/banner03.png')},
  {path: require('../../assets/banners/banner04.png')},
  {path: require('../../assets/banners/banner05.png')},
  {path: require('../../assets/banners/banner01.png')},
  {path: require('../../assets/banners/banner02.png')},
  {path: require('../../assets/banners/banner03.png')},
  {path: require('../../assets/banners/banner04.png')},
  {path: require('../../assets/banners/banner05.png')},
];
const {width: screenWidth} = Dimensions.get('window');

const MyCarouselImage = props => {
  const [entries, setEntries] = useState([]);
  const carouselRef = useRef(null);

  const goForward = () => {
    carouselRef.current.snapToNext();
  };

  useEffect(() => {
    setEntries(props.images || banners_images);
  }, []);

  const renderItem = ({item, index}, parallaxProps) => {
    return (
      <View style={styles.item}>
        <ParallaxImage
          //   source={{uri: item.illustration}}
          source={item.path}
          containerStyle={styles.imageContainer}
          style={styles.image}
          parallaxFactor={0.0}
          {...parallaxProps}
        />
        {/* <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text> */}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* <TouchableOpacity onPress={goForward}>
        <Text>go to next slide</Text>
      </TouchableOpacity> */}
      <Carousel
        ref={carouselRef}
        sliderWidth={screenWidth}
        sliderHeight={screenWidth}
        itemWidth={screenWidth - 100}
        data={entries}
        renderItem={renderItem}
        hasParallaxImages={true}
        autoplay={true}
        loop={true}
      />
    </View>
  );
};

export default MyCarouselImage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    width: screenWidth - 100,
    height: screenWidth / 2 - 50,
    // borderRadius: 20,
  },
  imageContainer: {
    flex: 1,
    marginBottom: Platform.select({ios: 0, android: 1}), // Prevent a random Android rendering issue
    backgroundColor: colors.background,
    // borderRadius: 10,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: 'stretch',
    borderRadius: 15,
  },
});
