import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Header from '../Header';
import { colors, isAndroid } from '../../constants/appStyles';

const ChooseTeleCaller = (props) => {
  const [selectedOption, setSelectedOption] = useState(null);

  const navigateToMarketingProjects = () => {
    props.navigation.navigate('TelemarketingProjects', { caller_type: selectedOption })
  }

  return (
    <View style={{ flex: 1, marginTop: isAndroid ? -20 : 0 }}>
      <Header {...props} title="TeleCaller" />
      <View style={styles.container}>
        <View style={styles.optionContainer}>
          <TouchableOpacity style={styles.option} onPress={() => setSelectedOption('2')}>
            <View style={[styles.radio, selectedOption === '2' && styles.radioSelected]} />
            <View style={styles.textContainer}>
              <Text style={styles.optionTitle}>Pay Call - ₹4 per pulse</Text>
              <Text style={styles.optionText}>1. You can pay per call</Text>
              <Text style={styles.optionText}>2. Calls will be finalised after accepting by you</Text>
              <Text style={styles.optionText}>3. Each call duration will be maximum 5min</Text>
              <Text style={styles.optionText}>4. Call charges will be 4/- per pulse</Text>
              <Text style={styles.optionText}>5. Have to maintain prepaid wallet</Text>
              <Text style={styles.optionText}>6. CDR data will be provided</Text>
              <Text style={styles.optionText}>7. Call schedule will be provided</Text>
              <Text style={styles.optionText}>8. Call feedback will be provided</Text>
              <Text style={styles.optionText}>9. Call recording will be provided</Text>
              <Text style={styles.optionText}>10. You can stop Tele caller any time</Text>
              <Text style={styles.optionText}>11. You can assign multiple callers within same budget</Text>
              <Text style={styles.optionText}>12. Common number will be provided</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option} onPress={() => setSelectedOption('1')}>
            <View style={[styles.radio, selectedOption === '1' && styles.radioSelected]} />
            <View style={styles.textContainer}>
              <Text style={styles.optionTitle}>Dedicated - ₹15000/M</Text>
              <Text style={styles.optionText}>1. Monthly contract will be provided</Text>
              <Text style={styles.optionText}>2. No additional call charges</Text>
              <Text style={styles.optionText}>3. Each call duration will be maximum 2min</Text>
              <Text style={styles.optionText}>4. Advance salary should be deposited</Text>
              <Text style={styles.optionText}>5. CDR data will be provided</Text>
              <Text style={styles.optionText}>6. Call feedback will be provided</Text>
              <Text style={styles.optionText}>7. Call recording will be provided</Text>
              <Text style={styles.optionText}>8. Dedicated caller will be allotted</Text>
              <Text style={styles.optionText}>9. Dedicated number will be provided</Text>
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={navigateToMarketingProjects} style={styles.assignButton}>
          <Text style={styles.buttonText}>Assign Tele Caller</Text>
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
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  radio: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#aaa',
    marginRight: 10,
    marginTop: 5,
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
    marginBottom: 5,
  },
  optionText: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 2,
  },
  assignButton: {
    backgroundColor: colors.background,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    width: '50%',
    alignSelf: 'center',
    borderRadius: 16
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    //fontWeight: 'bold',
  },
});

export default ChooseTeleCaller;
