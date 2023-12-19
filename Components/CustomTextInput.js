import React from 'react';
import {View, TextInput, Image} from 'react-native';
import {colors} from '../constants/appStyles';

export default function CustomTextInput(props) {
  const {
    value,
    placeholder,
    onChangeText,
    keyboardType,
    maxLength,
    isEditable = true,
  } = props;
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
      }}>
      <TextInput
        maxLength={maxLength}
        selectionColor={colors.primary}
        placeholder={placeholder}
        placeholderTextColor={colors.white}
        keyboardType={keyboardType}
        value={value}
        editable={isEditable}
        style={{
          paddingHorizontal: 20,
          borderRadius: 10,
          backgroundColor: colors.background3,
          borderWidth: 1,
          fontSize: 16,
          borderColor: colors.background3,
          textAlign: 'left',
          color: colors.white,
          paddingVertical: 10,
          margin: 10,
          width: '95%',
        }}
        onChangeText={text => onChangeText(text)}
      />
      {/* <Image
        style={{width: 22, height: 22}}
        resizeMode="contain"
        source={require('../assets/icon_images/icon101.png')}
      /> */}
    </View>
  );
}

CustomTextInput.defaultProps = {
  onChangeText: () => {},
  keyboardType: 'default',
};
