import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Header from '../Header';
import {colors, isAndroid, spacing} from '../../constants/appStyles';
import CheckBox from '@react-native-community/checkbox';

const DedicatedTeleCaller = props => {
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <View style={{flex: 1, marginTop: isAndroid ? -30 : 0}}>
      <Header {...props} title="Dedicated Number" />

      <View style={styles.container}>
        {/* <View style={styles.optionContainer}>
          <TouchableOpacity
            style={styles.option}
            onPress={() => setSelectedOption('dedicated')}>
            <View
              style={[
                styles.radio,
                selectedOption === 'dedicated' && styles.radioSelected,
              ]}
            />
            <View style={styles.textContainer}>
              <Text style={styles.optionTitle}>
                I want Dedicated Phone number to My Project
              </Text>
              <Text style={styles.optionText}>Month - 600.00</Text>
              <Text style={styles.optionText}>Installation - 0.00</Text>
              <Text style={styles.optionText}>Pay for 3 months</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.option}
            onPress={() => setSelectedOption('shared')}>
            <View
              style={[
                styles.radio,
                selectedOption === 'shared' && styles.radioSelected,
              ]}
            />
            <View style={styles.textContainer}>
              <Text style={styles.optionTitle}>
                I will Continue with Shared Phone number
              </Text>
              <Text style={styles.optionText}>Month - 0.00</Text>
              <Text style={styles.optionText}>Installation - 0.00</Text>
            </View>
          </TouchableOpacity>
        </View> */}
        <View style={styles.existingNumbersContainer}>
          {/* <Text style={styles.existingNumbersTitle}>
            Existing Dedicated Numbers
          </Text> */}
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <CheckBox
                value={true}

                // onValueChange={() => handleCheckboxChange(location, setSelectedLocations, selectedLocations[location])}
              />

              <Text style={styles.numberText}>834556674</Text>
            </View>
            <Text style={styles.numberText}>{'22-11-2024'}</Text>
            <Text style={styles.active}>Active</Text>
          </View>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <CheckBox
                value={true}
                tintColors={{
                  false: 'gray',
                }}
                // onValueChange={() => handleCheckboxChange(location, setSelectedLocations, selectedLocations[location])}
              />

              <Text style={styles.numberText}>934556674</Text>
            </View>
            <Text style={styles.numberText}>{'20-11-2024'}</Text>
            <Text style={styles.surrendered}>Surrendered</Text>
          </View>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <CheckBox
                value={true}
                tintColors={{
                  false: 'gray',
                }}
                // onValueChange={() => handleCheckboxChange(location, setSelectedLocations, selectedLocations[location])}
              />

              <Text style={styles.numberText}>734556674</Text>
            </View>
            <Text style={styles.numberText}>{'15-11-2024'}</Text>
            <Text style={styles.surrendered}>Surrendered</Text>
          </View>
        </View>
        <TouchableOpacity
          style={{
            width: '95%',
            backgroundColor: colors.background3,
            paddingVertical: spacing(10),
            paddingHorizontal: spacing(15),
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: spacing(80),
          }}>
          <Text style={[{fontSize: 14, color: colors.white}]}>
            Request For New Number
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 16,
  },
  optionContainer: {
    marginVertical: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  radio: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#aaa',
    marginRight: 10,
  },
  radioSelected: {
    backgroundColor: colors.skyblue,
  },
  textContainer: {
    flex: 1,
  },
  optionTitle: {
    color: colors.skyblue,
    fontSize: 16,
    fontWeight: 'bold',
  },
  optionText: {
    color: '#fff',
    fontSize: 14,
  },
  existingNumbersContainer: {
    marginTop: 20,
  },
  existingNumbersTitle: {
    color: '#3d84a8',
    fontSize: 16,
    fontWeight: 'bold',
  },
  numberText: {
    color: '#fff',
    fontSize: 14,
    marginTop: 5,
  },
  active: {
    color: '#3d84a8',
  },
  surrendered: {
    color: '#d9534f',
  },
});

export default DedicatedTeleCaller;
