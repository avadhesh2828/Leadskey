import {StyleSheet} from 'react-native';
import {colors, isIos, spacing} from '../../constants/appStyles';

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    padding: spacing(5),
  },
  button: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  selected: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    fontSize: 18,
    color: colors.white,
    fontWeight: '500',
    width: '100%',

    marginTop: -5,
  },
  containerButtons: {
    paddingTop: spacing(5),
    // paddingHorizontal: spacing(5),
    width: '90%',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    // marginRight: 20,
    marginVertical: 20,
  },
  active: {
    color: '#8BC34A',
  },
  inactive: {
    color: '#fff',
  },
  radioButtonHolder: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#8BC34A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioButtonSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#8BC34A',
  },
});
