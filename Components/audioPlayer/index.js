import React, {useEffect, useRef, useState} from 'react';
import {View, TouchableOpacity, Text, StyleSheet, Image} from 'react-native';
import Sound from 'react-native-sound';
// import ProgressBar from 'react-native-progress/Bar';
import PopupView from '../popup';
import {colors, spacing} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PropTypes from 'prop-types';
import TextBox from '../textBox';

const AudioPlayer = props => {
  // const [playStatus, setPlayStatus] = useState('paused');
  // const [duration, setDuration] = useState(0);
  // const [currentTime, setCurrentTime] = useState(0);
  const {audioFile} = props;
  console.log('Audio is ', JSON.stringify(audioFile));
  let sound;
  let nameSplit = audioFile.split('/');
  let name = nameSplit[nameSplit.length - 1];
  console.log('split', nameSplit, name);

  let soundRef = useRef(null);
  console.log('sound is ', soundRef.current);
  //   =Sound.setCategory('Playback');

  // useEffect(() => {
  //   if (props.visible) {
  //     sound.current = new Sound(audioFile, '', error => {
  //       if (error) {
  //         console.log(error);
  //       } else {
  //         setDuration(Math.floor(sound.current.getDuration()));
  //         sound.current.play();
  //         setPlayStatus('playing');
  //         //   sound.setOnPlaybackStatusUpdate(status => {
  //         //     setCurrentTime(Math.floor(status.currentTime));
  //         //     if (status.didJustFinish) {
  //         //       setPlayStatus('paused');
  //         //     }
  //         //   });
  //       }
  //     });
  //   } else {
  //     onStop();
  //   }
  // }, [props.visible]);

  // const onPlay = async () => {
  //   if (!sound) {
  //     sound = new Sound(audioFile, '', error => {
  //       if (error) {
  //         console.log(error);
  //       } else {
  //         setDuration(Math.floor(sound.getDuration()));
  //         sound.play();
  //         setPlayStatus('playing');
  //         //   sound.setOnPlaybackStatusUpdate(status => {
  //         //     setCurrentTime(Math.floor(status.currentTime));
  //         //     if (status.didJustFinish) {
  //         //       setPlayStatus('paused');
  //         //     }
  //         //   });
  //       }
  //     });
  //   } else {
  //     sound.play();
  //     setPlayStatus('playing');
  //   }
  // };

  // const onPause = () => {
  //   sound.current?.pause();
  //   setPlayStatus('paused');
  // };

  // const onStop = () => {
  //   sound.current?.stop();
  //   setPlayStatus('paused');
  //   setCurrentTime(0);
  // };

  const [isPlaying, setIsPlaying] = useState(false);

  const onPlay = async () => {
    soundRef.current = new Sound(audioFile, Sound.MAIN_BUNDLE, error => {
      if (error) {
        console.log('failed to load the sound', error);
        return;
      }

      setIsPlaying(true);
      soundRef.current?.play(success => {
        if (success) {
          console.log('successfully finished playing');
        } else {
          console.log('playback failed due to audio decoding errors');
        }
        setIsPlaying(false);
        soundRef.current.release();
      });
    });
  };

  useEffect(() => {
    if (props.visible && !isPlaying) {
      onPlay();
    }
  }, [props.visible]);

  const onStop = async () => {
    if (soundRef.current) {
      soundRef.current.stop();
      setIsPlaying(false);
      soundRef.current.release();
    }
  };

  // const onPause = async () => {
  //   if (soundRef.current) {
  //     soundRef.current.pause();
  //     setIsPlaying(false);
  //   }
  // };

  const onClose = () => {
    onStop();
    props.onClose();
  };

  return (
    <PopupView
      // onRequestClose={props.onRequestClose}
      visible={props.visible}
      cardStyle={styles.cardStyle}>
      <View style={{backgroundColor: colors.background}}>
        <View
          style={{
            // backgroundColor: 'red',
            width: '100%',
            flexDirection: 'row',
          }}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              paddingHorizontal: 30,
            }}>
            <TextBox bold style={{color: colors.white}}>
              {'Recording Play'}
            </TextBox>
          </View>
          <View style={{justifyContent: 'flex-end', alignItems: 'flex-end'}}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons
                color={colors.primary}
                name="close-circle-outline"
                size={30}
              />
            </TouchableOpacity>
          </View>
        </View>
        {/* <View>
          <ProgressBar
            progress={currentTime / duration}
            width={200}
            height={20}
            color="#3399ff"
            unfilledColor="#cccccc"
            borderWidth={0}
          />
        </View> */}
        <View style={styles.container}>
          {/* <TouchableOpacity
            onPress={onPlay}
            style={styles.button}
            disabled={isPlaying}>
            <Ionicons color={colors.primary} name="play" size={30} />
          </TouchableOpacity> */}
          {/* <TouchableOpacity onPress={onPause} style={styles.button}>
            <Ionicons color={colors.primary} name="pause" size={30} />
          </TouchableOpacity> */}
          {/* <TouchableOpacity
            onPress={onStop}
            style={styles.button}
            disabled={!isPlaying}>
            <Ionicons color={colors.primary} name="stop" size={30} />
          </TouchableOpacity> */}

          {/* <Image
            source={require('../../assets/gif/music01.gif')}
            style={{width: '90%', height: 100}}
            resizeMode="stretch"
          /> */}

          <Ionicons color={colors.primary} name="musical-notes" size={30} />
        </View>
      </View>
    </PopupView>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    width: '90%',
    padding: spacing(10),
    backgroundColor: colors.background,
    borderRadius: spacing(20),
  },
  container: {
    // flex: 1,
    // height: 200,
    // width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: 'yellow',
    paddingTop: 20,
  },
  button: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    margin: 10,
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: 'white',
    color: 'red',
  },
});

AudioPlayer.defaultProps = {
  // onRequestClose: () => {},
  onClose: () => {},
};
AudioPlayer.propTypes = {
  // onRequestClose: PropTypes.func,
  onClose: PropTypes.func,
};

export default AudioPlayer;
