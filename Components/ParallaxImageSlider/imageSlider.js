import React, {useRef, useState, useEffect} from 'react';
import Carousel, {ParallaxImage} from 'react-native-snap-carousel';
import {
  View,
  Text,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Linking,
} from 'react-native';
import {colors, spacing} from '../../constants/appStyles';
import getAppConfig from '../../config/appconfig';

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
    setEntries(props?.adsList);
  }, []);

  const renderItem = ({item, index}, parallaxProps) => {
    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => Linking.openURL(item?.banner_link)}>
        <ParallaxImage
          // source={require('../../assets/banners/banner.png')}
          source={{
            uri: `${
              getAppConfig().siteBaseUrl +
              '/public/bannerads/' +
              item?.banner_image
            }`,
          }}
          containerStyle={styles.imageContainer}
          style={styles.image}
          parallaxFactor={0.0}
          {...parallaxProps}
        />
        <View style={styles.adTextContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {'Ad'}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* <TouchableOpacity onPress={goForward}>
        <Text>go to next slide</Text>
      </TouchableOpacity> */}
      <Carousel
        ref={carouselRef}
        sliderWidth={400}
        sliderHeig4t={150}
        itemWidth={400}
        data={props?.adsList}
        renderItem={renderItem}
        hasParallaxImages={true}
        autoplay={true}
        loop={true}
        autoplayInterval={5000}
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
    width: 390,
    height: 150,
    marginHorizontal: 10,
    // borderRadius: 20,
  },
  imageContainer: {
    flex: 1,
    marginBottom: Platform.select({ios: 0, android: 1}), // Prevent a random Android rendering issue
    // backgroundColor: colors.background,
    // borderRadius: 10,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: 'cover',
    borderRadius: 15,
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
});
