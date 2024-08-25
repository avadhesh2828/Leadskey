import {Image, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {colors, spacing} from '../../constants/appStyles';
import PropTypes from 'prop-types';
import {BUTTON_TYPES} from '../../constants/variables';

const Checkbox = props => (
  <TouchableOpacity
    style={[
      styles.radioButton,
      props?.customStyle,
      props?.selected ? styles.active : null,
    ]}
    onPress={props?.onPress}>
    {console.log('customStyle', props)}
    <View style={styles.radioButtonHolder}>
      <Image
        style={{
          width: props?.selected ? 18 : 25,
          height: props?.selected ? 18 : 25,
          // alignSelf: 'center',
        }}
        source={
          props?.selected
            ? require('../../assets/icon_images/checkbox.png')
            : require('../../assets/icon_images/unchecked.png')
        }
      />
    </View>
    <Text style={[styles.buttonText, styles.inactive]}>{props?.title}</Text>
  </TouchableOpacity>
);

const CheckboxGroups = props => {
  // const [selected, setSelected] = useState(props.options[0].value);
  return (
    <View style={[styles.container, props.mainContainerStyle]}>
      <View style={{width: '100%', paddingLeft: spacing(10)}}>
        <Text style={{fontSize: 18, color: colors.white, fontWeight: '500'}}>
          {props.title}
        </Text>
      </View>
      {console.log('customStyle1', props?.customStyle)}
      <View style={styles.containerButtons}>
        {props.options.map((option, index) => (
          <Checkbox
            key={index}
            title={option.title}
            value={option.value}
            selected={option.selected}
            onPress={() => props.setSelected(option.selected, index)}
            customStyle={props?.customStyle}
          />
        ))}
      </View>
    </View>
  );
};
CheckboxGroups.defaultProps = {
  title: 'Radio Buttons',
  selected: '',
  setSelected: () => {},
  options: [
    {title: 'Option 1', value: 'option1', selected: true},
    {title: 'Option 2', value: 'option2', selected: false},
    {title: 'Option 3', value: 'option3', selected: true},
  ],
};

CheckboxGroups.propTypes = {
  title: PropTypes.string,
  selected: PropTypes.string,
  setSelected: PropTypes.function,
  options: PropTypes.array,
};

export default CheckboxGroups;
