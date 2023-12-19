import {StyleSheet} from 'react-native';
import {colors, spacing} from '../../constants/appStyles';

export default StyleSheet.create({
  cardStyle: {
    width: '75%',
    paddingVertical: spacing(20),
    backgroundColor: colors.background,
    borderRadius: spacing(20),
  },
  buttons: {
    marginTop: spacing(20),
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    paddingVertical: spacing(8),
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  cancelButton: {
    borderColor: colors.primary,
    marginRight: spacing(20),
    backgroundColor: colors.white,
    color: colors.primaryLight,
  },
});
