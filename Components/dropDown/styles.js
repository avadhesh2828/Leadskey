import {StyleSheet} from 'react-native';
import {colors, isIos, spacing} from '../../constants/appStyles';

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    padding: spacing(5),
  },
  dropdown: {
    height: 50,
    width: '100%',
    backgroundColor: 'transparent',
    // backgroundColor: colors.red,
    borderColor: '#ced4da',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: isIos ? 10 : undefined,
    marginLeft: 5,
    marginRight: 5,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  placeholderStyle: {
    fontSize: 16,
    color: colors.gray,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: colors.white,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    backgroundColor: colors.background3,
  },
  icon: {
    marginRight: 5,
    color: colors.gray2,
  },
  selectedStyle: {
    borderRadius: 12,
  },
});
