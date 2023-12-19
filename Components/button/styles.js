import {StyleSheet} from 'react-native';
import {colors, fontSize, spacing} from '../../constants/appStyles';

export default StyleSheet.create({
  buttonStyle: {
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: spacing(10),
    borderRadius: 100,
    borderColor: colors.primary,
    borderWidth: 1,
    flex: 1,
  },
  primary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  outlined: {
    backgroundColor: colors.tintLight,
    borderColor: colors.primary,
  },
  buttonTxt: {
    color: colors.white,
    fontSize: fontSize(16),
    fontWeight: '400',
    backgroundColor: 'transparent',
    textAlign: 'center',
  },
  primaryButtonTxt: {
    color: colors.white,
    fontSize: 16,
  },
  outlinedButtonTxt: {
    color: colors.primaryLight,
  },
  iconView: {
    paddingRight: spacing(10),
  },
});
