import {Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {colors, spacing} from '../../constants/appStyles';
import PropTypes from 'prop-types';
import {BUTTON_TYPES} from '../../constants/variables';

const RadioButton = ({title, selected, onPress}) => (
  <TouchableOpacity
    style={[styles.radioButton, selected ? styles.active : null]}
    onPress={onPress}>
    <View style={styles.radioButtonHolder}>
      {selected ? <View style={styles.radioButtonSelected} /> : null}
    </View>
    <Text
      style={[
        styles.buttonText,
        styles.inactive,
        {fontSize: 14, marginTop: spacing(0.5)},
      ]}>
      {title}
    </Text>
  </TouchableOpacity>
);

const CustomRadioButtonGroups = props => {
  // const [selected, setSelected] = useState(props.options[0].value);
  return (
    <View style={styles.container}>
      <View
        style={{
          width: '100%',
          paddingLeft: spacing(15),
          paddingTop: spacing(10),
        }}>
        <Text style={styles.buttonText}>{props.title}</Text>
      </View>
      <View style={styles.containerButtons}>
        {props.options.map(option => (
          <RadioButton
            key={option.value}
            title={option.title}
            value={option.value}
            selected={props.selected === option.value}
            onPress={() => props.setSelected(option.value)}
          />
        ))}
      </View>
    </View>
  );
};
CustomRadioButtonGroups.defaultProps = {
  title: 'Radio Buttons',
  selected: '',
  setSelected: () => {},
  options: [
    {title: 'Option 1', value: 'option1'},
    {title: 'Option 2', value: 'option2'},
    {title: 'Option 3', value: 'option3'},
  ],
};

CustomRadioButtonGroups.propTypes = {
  title: PropTypes.string,
  selected: PropTypes.string,
  setSelected: PropTypes.function,
  options: PropTypes.array,
};

export default CustomRadioButtonGroups;
