import {StyleSheet} from 'react-native';
import {colors} from '../../constants/appStyles';

export default StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  cardStyle: {
    backgroundColor: colors.white,
    width: '95%',
    borderRadius: 5,
  },
});
