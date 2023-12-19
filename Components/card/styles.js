import {boxShadow, colors, spacing} from "../../constants/appStyles";
import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  label: {
    backgroundColor: 'white',
    paddingHorizontal: spacing(7),
    paddingVertical: spacing(2),
    borderRadius: 5,
  },
  card: {
    padding: spacing(15),
    marginVertical: spacing(5),
    borderRadius: spacing(5),
    backgroundColor: colors.background2,
    ...boxShadow,
  },
});
