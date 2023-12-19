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
import {colors, spacing} from '../../constants/appStyles';
import YoutubePlayer from 'react-native-youtube-iframe';
import PopupView from '../popup';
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

const MyCarousel = props => {
  const [entries, setEntries] = useState([]);
  const carouselRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [currentId, setCurrentId] = useState(false);

  const goForward = () => {
    carouselRef.current.snapToNext();
  };

  useEffect(() => {
    setEntries(props.videoList || banners_images);
  }, []);

  const renderItem = ({item, index}, parallaxProps) => {
    return (
      <TouchableOpacity
      // onPress={() => {
      //   setCurrentId(item.youtube_link.split('v=')[1].substring(0, 11));
      //   setVisible(true);
      // }}
      >
        <YoutubePlayer
          height={spacing(220)}
          width="100%"
          videoId={item.youtube_link.split('v=')[1].substring(0, 11)}
          webViewStyle={{borderRadius: 20}}
          play={currentId}
          onChangeState={() => {
            setCurrentId(item.youtube_link.split('v=')[1].substring(0, 11));
            // setVisible(true);
          }}
        />
        {/* <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text> */}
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
        sliderWidth={screenWidth}
        sliderHeight={screenWidth}
        itemWidth={screenWidth - 100}
        data={entries}
        renderItem={renderItem}
        hasParallaxImages={true}
        autoplay={true}
        loop={true}
      />

      <PopupView
        onRequestClose={() => setVisible(false)}
        visible={visible}
        cardStyle={styles.cardStyle}>
        <YoutubePlayer
          height={spacing(180)}
          width="100%"
          videoId={currentId}
          webViewStyle={{borderRadius: 20}}
        />
      </PopupView>
    </View>
  );
};

export default MyCarousel;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    width: screenWidth - 100,
    height: screenWidth / 2 - 20,
    borderRadius: 20,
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
  cardStyle: {
    width: '85%',
    paddingVertical: spacing(20),
    backgroundColor: colors.background,
    borderRadius: spacing(20),
  },
});
