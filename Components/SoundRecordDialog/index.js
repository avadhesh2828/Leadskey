import React, {useState} from 'react';
import {Platform, Text, View} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';
import PopupView from '../popup';
import Button from '../button';
import {colors, fontSizes, spacing} from '../../constants/appStyles';
import TextBox from '../textBox';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AudioRecorderPlayer, {
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  AudioEncoderAndroidType,
  AudioSet,
  AudioSourceAndroidType,
} from 'react-native-audio-recorder-player';
import RNFetchBlob from 'rn-fetch-blob';

function SoundRecordDialog(props) {
  const [recordSecs, setRecordSecs] = useState(0);
  const [recordTime, setRecordTime] = useState(0);
  const [currentPositionSec, setCurrentPositionSec] = useState(0);
  const [currentDurationSec, setCurrentDurationSec] = useState(0);
  const [playTime, setPlayTime] = useState('00:00:00');
  const [duration, setDuration] = useState('00:00:00');
  const audioRecorderPlayer = new AudioRecorderPlayer();
  const dirs = RNFetchBlob.fs.dirs;
  const path = Platform.select({
    ios: 'hello.m4a',
    android: `${dirs.CacheDir}/hello.mp3`,
  });

  const onStartRecord = async () => {
    const audioSet = {
      AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
      AudioSourceAndroid: AudioSourceAndroidType.MIC,
      AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
      AVNumberOfChannelsKeyIOS: 2,
      AVFormatIDKeyIOS: AVEncodingOption.aac,
    };
    console.log('audioSet', audioSet);
    const uri = await audioRecorderPlayer.startRecorder(path, audioSet);
    audioRecorderPlayer.addRecordBackListener(e => {
      setRecordSecs(e.currentPosition);
      setRecordTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)));
    });
    console.log(`uri: ${uri}`);
  };

  const onStopRecord = async () => {
    const result = await audioRecorderPlayer.stopRecorder();
    console.log(
      ' audioRecorderPlayer.removeRecordBackListener()',
      audioRecorderPlayer.removeRecordBackListener(),
    );
    setRecordSecs(0);
    console.log(result);
  };

  const onStartPlay = async () => {
    console.log('onStartPlay');
    const path = 'sound.mp4';
    const msg = await audioRecorderPlayer.startPlayer(path);
    audioRecorderPlayer.setVolume(1.0);
    console.log(msg);
    audioRecorderPlayer.addPlayBackListener(e => {
      if (e.currentPosition === e.duration) {
        console.log('finished');
        audioRecorderPlayer.stopPlayer();
      }

      currentPositionSec(e.currentPosition),
        currentDurationSec(e.duration),
        setPlayTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)));
      setDuration(audioRecorderPlayer.mmssss(Math.floor(e.duration)));
    });
  };

  const onPausePlay = async () => {
    await audioRecorderPlayer.pausePlayer();
  };

  const onStopPlay = async () => {
    console.log('onStopPlay');
    audioRecorderPlayer.stopPlayer();
    audioRecorderPlayer.removePlayBackListener();
  };

  console.log('dir', dirs, path);
  return (
    <PopupView
      onRequestClose={props.onRequestClose}
      visible={props.visible}
      cardStyle={styles.cardStyle}>
      <View style={{padding: spacing(20), backgroundColor: colors.background}}>
        {props.showIcon ? (
          <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <Ionicons
              name="checkmark-circle-outline"
              size={spacing(80)}
              color="green"
            />
            <TextBox
              style={{
                textAlign: 'center',
                fontSize: fontSizes.h2,
                marginBottom: spacing(5),
                color: colors.green,
              }}>
              Thanks
            </TextBox>
          </View>
        ) : null}

        <Text>
          {playTime} / {duration}
        </Text>
        <TextBox
          style={{
            textAlign: 'center',
            fontSize: fontSizes.body1,
            marginBottom: spacing(20),
            color: colors.white,
          }}
          type="body1">
          {recordTime}
        </TextBox>
        <View
          style={
            props.hideCancel
              ? {...styles.buttons, justifyContent: 'center'}
              : styles.buttons
          }>
          <Button
            onPress={() => onStartRecord()}
            textStyle={{color: colors.primaryLight}}
            style={{...styles.button, ...styles.cancelButton}}>
            {'start'}
          </Button>
          <Button
            onPress={() => onStopRecord()}
            textStyle={{color: colors.primaryLight}}
            style={{...styles.button, ...styles.cancelButton}}>
            {'stop'}
          </Button>
          <Button
            onPress={() => onStartPlay()}
            textStyle={{color: colors.primaryLight}}
            style={{...styles.button, ...styles.cancelButton}}>
            {'start play'}
          </Button>
          <Button
            onPress={() => onStopPlay()}
            textStyle={{color: colors.primaryLight}}
            style={{...styles.button, ...styles.cancelButton}}>
            {'stop play'}
          </Button>
        </View>
      </View>
    </PopupView>
  );
}

SoundRecordDialog.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: false,
  showIcon: false,
};

SoundRecordDialog.propTypes = {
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

export default SoundRecordDialog;
