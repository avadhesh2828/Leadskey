import React from 'react';
import {StyleSheet} from 'react-native';
import {colors, SCREEN_HEIGHT, SCREEN_WIDTH} from '../constants/appStyles';

const GlobleStyles = StyleSheet.create({
  loaderScreen: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    height: SCREEN_HEIGHT - 200,
  },
  NoDataScreen: {
    flexDirection: 'row',
    borderRadius: 5,
    backgroundColor: colors.background2,
    marginHorizontal: 20,
    marginVertical: 5,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  scrollItem: {
    borderRadius: 10,
    backgroundColor: colors.background2,
    marginVertical: 7,
    width: SCREEN_WIDTH - 20,
    paddingRight: 15,
    elevation: 5,
    marginHorizontal: 10,
    padding: 10,
  },
  scrollItemViewImage: {
    justifyContent: 'center',
    alignContent: 'center',
    width: 60,
    height: 60,
    overflow: 'hidden',
    // elevation: 5,
    //   borderWidth: 1,
    borderRadius: 50,
    marginRight: 5,
    // backgroundColor: 'red',
  },
  scrollItemImage: {
    width: 60,
    height: 60,
    // resizeMode: 'center',
    alignSelf: 'center',
  },
});

export default GlobleStyles;
