import React, { useMemo, useRef, useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Button, Modal, TouchableWithoutFeedback } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import CheckBox from '@react-native-community/checkbox';

const BottomSheetFilterComponent = ({ filterRef,isVisible, onClose }) => {
  const snapPoints = useMemo(() => ['90%'], []);

  //const filterRef = useRef()

  const [selectedStates, setSelectedStates] = useState({});
  const [selectedLocations, setSelectedLocations] = useState({});
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState({});
  const [selectedPriceRanges, setSelectedPriceRanges] = useState({});

  const handleCheckboxChange = (key, stateSetter, currentValue) => {
    stateSetter((prevState) => ({
      ...prevState,
      [key]: !currentValue,
    }));
  };

  useEffect(() => {
    if (isVisible && filterRef.current) {
      setTimeout(() => {
        filterRef.current.expand(); // Opens the bottom sheet after a short delay
      }, 100); // Adjust the delay time if necessary
    }
  }, [isVisible]);

  return (
    <Modal visible={isVisible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View style={styles.modalBackground}>
        <BottomSheet
          enablePanDownToClose={true}
          ref={filterRef}
          index={-1} // Start closed
          snapPoints={snapPoints}
          containerStyle={styles.bottomSheetContainer}
          onClose={onClose} // Close modal when BottomSheet is dismissed
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            style={styles.scrollView}
          >
            <Text style={styles.sectionTitle}>By State</Text>
            <View style={styles.checkboxContainer}>
              {['Telangana', 'Andhrapradesh', 'Karnataka', 'Tamilnadu', 'Maharastra', 'MORE'].map((state, index) => (
                <View key={index} style={styles.checkboxWrapper}>
                  <CheckBox
                    value={!!selectedStates[state]}
                    onValueChange={() => handleCheckboxChange(state, setSelectedStates, selectedStates[state])}
                  />
                  <Text style={styles.checkboxLabel}>{state}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionTitle}>By Location</Text>
            <View style={styles.checkboxContainer}>
              {['Hyderabad', 'Bangalore', 'Chennai', 'Amaravathi', 'Pune', 'MORE'].map((location, index) => (
                <View key={index} style={styles.checkboxWrapper}>
                  <CheckBox
                    value={!!selectedLocations[location]}
                    onValueChange={() => handleCheckboxChange(location, setSelectedLocations, selectedLocations[location])}
                  />
                  <Text style={styles.checkboxLabel}>{location}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Property Type</Text>
            <View style={styles.checkboxContainer}>
              {['Plots', 'Flats', 'Villas'].map((type, index) => (
                <View key={index} style={styles.checkboxWrapper}>
                  <CheckBox
                    value={!!selectedPropertyTypes[type]}
                    onValueChange={() => handleCheckboxChange(type, setSelectedPropertyTypes, selectedPropertyTypes[type])}
                  />
                  <Text style={styles.checkboxLabel}>{type}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionTitle}>By Price Range</Text>
            <View style={styles.checkboxContainer}>
              {['1000 - 5000', '50001 - 100000', '100001 - 1000000', '1000001 - 10000000', 'more than 1cr'].map((price, index) => (
                <View key={index} style={styles.checkboxWrapper}>
                  <CheckBox
                    value={!!selectedPriceRanges[price]}
                    onValueChange={() => handleCheckboxChange(price, setSelectedPriceRanges, selectedPriceRanges[price])}
                  />
                  <Text style={styles.checkboxLabel}>{price}</Text>
                </View>
              ))}
            </View>

            <View style={styles.buttonContainer}>
              <Button title="Close" onPress={() => filterRef.current?.close()} />
              <Button title="OK" onPress={() => { /* Handle OK action */ }} />
            </View>
          </ScrollView>
        </BottomSheet>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    justifyContent: 'flex-end',
    alignItems:'flex-end'
  },
  bottomSheetContainer: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height:'100%',
    bottom:0,
   // overflow: 'hidden',
   // alignSelf:'auto'
  },
  scrollContainer: {
    padding: 20,
    backgroundColor: '#1a1a1a',
    flexGrow: 1,
  },
  scrollView: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#00b7ff',
    marginBottom: 10,
    marginTop: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  checkboxWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    width: '48%',
  },
  checkboxLabel: {
    color: '#fff',
    marginLeft: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
});

export default BottomSheetFilterComponent;
