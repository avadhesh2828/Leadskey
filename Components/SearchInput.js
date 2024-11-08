import React from 'react';
import {View, TextInput, Image, TouchableOpacity} from 'react-native';
import {colors, spacing} from '../constants/appStyles';
import MCIcon from 'react-native-vector-icons/MaterialIcons';
//withFilterIcon
export default function SearchInput(props) {


  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
      }}>
      <TextInput
        selectionColor={colors.primary}
        placeholder="Search ..."
        placeholderTextColor={colors.white}
        // keyboardType="numeric"
        value={props.value}
        //   editable={false}
        style={[
          {
            paddingHorizontal: 20,
            borderRadius: 10,
            backgroundColor: colors.background3,
            // borderWidth: spacing(1),
            fontSize: 12,
            borderColor: colors.homeBackground,
            textAlign: 'left',
            color: colors.white,
            padding: 5,
            margin: 10,
            width: '90%',
          },
          props?.textInputStyle,
        ]}
        onChangeText={props.onChangeText}
      />
      {props?.withIcon ? (
        <TouchableOpacity
          onPress={() => props.onClickIcon(props.value)}
          style={{position: 'absolute', right: 0, marginRight: spacing(30)}}>
          <MCIcon name="search" size={30} color={colors.white} />
        </TouchableOpacity>
      ) : null}
      {true ? (
        <TouchableOpacity
          onPress={() => props.onPressFilterIcon()}
          style={{position: 'absolute', right: 0, marginRight: spacing(30)}}>
          <MCIcon name="filter-list" size={30} color={colors.white} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

SearchInput.defaultProps = {
  onChangeText: () => {},
};
