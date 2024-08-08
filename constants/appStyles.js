import {Dimensions, Platform, StatusBar, PixelRatio} from 'react-native';
// import {getStatusBarHeight, isIphoneX} from '../util/isIphoneX';

export const isIos = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

export const SCREEN_WIDTH = Dimensions.get('window').width;
export const SCREEN_HEIGHT = Dimensions.get('window').height;

export const statusColor = [
  '#23c6c8',
  '#1ab394',
  '#f8ac59',
  '#1c84c6',
  '#e67e22',
  '#3498db',
  '#2ecc71',
  '#9b59b6',
  '#f00',
];
export const packsColor = [
  '#e67e22',
  '#3498db',
  '#2ecc71',
  '#9b59b6',
  '#23c6c8',
  '#1ab394',
  '#f8ac59',
  '#1c84c6',
  '#23c6c8',
  '#e67e22',
  '#3498db',
  '#2ecc71',
  '#9b59b6',
  '#23c6c8',
  '#1ab394',
  '#f8ac59',
  '#1c84c6',
  '#f00',
];

export const colors = {
  primary: 'skyblue',
  primaryLight: 'skyblue',
  white: '#fff',
  black: '#000',
  gray: '#b0b0b0',
  gray2: '#8E8E97',
  lightGray: '#C7C8CE',
  lightBlack: '#4a4a4a',
  orangeBlack: '#212529',
  darkGray: '#393939',
  borderGray: '#eeeeee',
  borderDarkGray: '#dee2e6',
  darkSlateBlue: '#495057',
  disabled: '#e9ecef',
  transparent: 'transparent',
  red: '#f00',
  green: '#0f0',
  whatsApp: '#25D366',
  MediumSlateBlue: '#7B68EE',
  gold: '#efa826',
  goldLight: '#c4a372',
  purple: '#800080',
  purple2: '#4A235A',
  background: '#272239',
  background2: '#2b263e',
  background3: '#36314a',
  homeBackground: '#E6ECFF',
  transparentBlack: 'rgba(0, 0, 0, 0.3)',
  lavender: '#E6E6FA',
  lightGreen: '#50BFA5',
  skyblue: 'skyblue',
};

export const fonts = {};

const widthPercentageToDP = (
  iphoneWidthPercent,
  androidWidthPercent = iphoneWidthPercent,
) => {
  const elemWidth =
    typeof iphoneWidthPercent === 'number'
      ? isIos
        ? iphoneWidthPercent
        : androidWidthPercent
      : parseFloat(isIos ? iphoneWidthPercent : androidWidthPercent);
  return PixelRatio.roundToNearestPixel((SCREEN_WIDTH * elemWidth) / 100);
};

export const HeightPercentageToDP = (
  iphoneHeightPercent,
  androidHeightPercent = iphoneHeightPercent,
) => {
  const elemHeight =
    typeof iphoneHeightPercent === 'number'
      ? isIos
        ? iphoneHeightPercent
        : androidHeightPercent
      : parseFloat(isIos ? iphoneHeightPercent : androidHeightPercent);
  return PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * elemHeight) / 100);
};

export const deviceDimensions = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
  WPTDP: widthPercentageToDP,
  HPTDP: HeightPercentageToDP,
  WHRatio: SCREEN_WIDTH / SCREEN_HEIGHT,
};

export const heiWidScale = 0.125;

export const heiWidScale2 = deviceDimensions.WHRatio < 0.5 ? 0.125 : 0.15;

export const scales2 = size => {
  return deviceDimensions.HPTDP(heiWidScale2 * size);
};

export const dimensions = {
  statusBar: getStatusBar(true),
};

function getStatusBar() {
  return !isIos ? StatusBar.currentHeight : 44;
}

export const fontSize = size => {
  const fontScale = deviceDimensions.WHRatio < 0.5 ? 0.123 : 0.135;
  return deviceDimensions.HPTDP(fontScale * size);
};

export const fontSizes = {
  extraLarge: fontSize(72), // 72
  large: fontSize(58), // 58
  h1: fontSize(36),
  h2: fontSize(28),
  h3: fontSize(26),
  h4: fontSize(24),
  h5: fontSize(22),
  h6: fontSize(20),
  body1: fontSize(18), // 18
  body2: fontSize(16),
  body3: fontSize(15),
  subtitle1: fontSize(14),
  subtitle2: fontSize(13),
  caption: fontSize(12),
  small: fontSize(10),
  xSmall: fontSize(8),
};

export const marginPaddingScale = deviceDimensions.WHRatio < 0.5 ? 0.125 : 0.11;
export const svgWidthScale = 0.122;
export const svgHeightScale = 0.126;

export const spacing = size => {
  // return size;
  return deviceDimensions.HPTDP(marginPaddingScale * size);
};

export const boxShadow = {
  elevation: 3,
  shadowColor: colors.gray,
  shadowOffset: {
    width: 0,
    height: 0,
  },
  shadowOpacity: 0.37,
  shadowRadius: 8,
};

export const HORIZONTAL_SPACE = spacing(15);
// export const BOTTOM_SPACE = isIphoneX() ? spacing(44) : spacing(20);
