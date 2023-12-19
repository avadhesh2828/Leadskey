import {StyleSheet} from 'react-native';
import {colors, spacing} from '../../../constants/appStyles';

export default StyleSheet.create({
  cardStyle: {
    width: '85%',
    paddingVertical: spacing(10),
    backgroundColor: colors.background,
    borderRadius: spacing(20),
  },
  buttons: {
    marginTop: spacing(20),
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  button: {
    paddingVertical: spacing(8),
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    width: spacing(150),
    flex: undefined,
    marginRight: spacing(20),
  },
  cancelButton: {
    borderColor: colors.primary,
    marginRight: spacing(20),
    backgroundColor: colors.white,
    color: colors.primaryLight,
  },
});
