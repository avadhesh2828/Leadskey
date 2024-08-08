import {Text, View} from 'react-native';
import React from 'react';
import {Dropdown} from 'react-native-element-dropdown';
import styles from './styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {colors, spacing} from '../../constants/appStyles';
import PropTypes from 'prop-types';

const DropDown = props => (
  <View style={styles.container}>
    <View style={{width: '100%', paddingLeft: spacing(15)}}>
      <Text style={{color: 'white'}}>{props.title}</Text>
    </View>
    <Dropdown
      style={[styles.dropdown, {borderColor: '#ced4da'}]}
      containerStyle={{
        backgroundColor: colors.background3,
      }}
      itemTextStyle={{color: colors.background}}
      activeColor={colors.gray}
      placeholderStyle={{color: colors.background}}
      selectedTextStyle={{color: colors.background}}
      inputSearchStyle={{color: colors.background}}
      iconStyle={styles.iconStyle}
      data={props.data}
      search
      maxHeight={300}
      labelField="label"
      valueField="value"
      placeholder={props.placeholder}
      searchPlaceholder="Search..."
      value={props.value}
      onChange={props.onChange}
      renderLeftIcon={() => (
        <AntDesign style={styles.icon} color="black" name="Safety" size={20} />
      )}
    />
  </View>
);
DropDown.defaultProps = {
  title: 'DropDown',
  placeholder: 'Select',
  value: 'option',
  onChange: () => {},
  data: {},
};

DropDown.propTypes = {
  title: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
  data: PropTypes.object,
};

export default DropDown;
