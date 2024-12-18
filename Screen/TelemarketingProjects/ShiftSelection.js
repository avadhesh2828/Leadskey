import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    Pressable,
    TouchableOpacity,
} from 'react-native';
import GradientButton from '../../Components/button/gradientButton';

const TelecallerShiftModal = (props) => {
    const { closeModal, selectedShift, setShift } = props
    const [modalVisible, setModalVisible] = useState(true);
    //const [selectedShift, setSelectedShift] = useState(null);

    return (
        <View style={styles.centeredView}>
            <Modal
                animationType="fade"
                transparent={true}
                visible={true}
                onRequestClose={() => closeModal()}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <View style={styles.content}>
                            <Text style={styles.title}>Telecaller Shift</Text>

                            {/* Custom "checkboxes" */}
                            <TouchableOpacity
                                style={[
                                    styles.option,
                                    selectedShift === '1' && styles.selectedOption,
                                ]}
                                onPress={() => setShift('1')}
                            >
                                <View
                                    style={[
                                        styles.customCheckbox,
                                        selectedShift === '1' && styles.checkedBox,
                                    ]}
                                />
                                <Text style={styles.optionText}>Shift 1 (10 AM - 2 PM)</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.option,
                                    selectedShift === '2' && styles.selectedOption,
                                ]}
                                onPress={() => setShift('2')}
                            >
                                <View
                                    style={[
                                        styles.customCheckbox,
                                        selectedShift === '2' && styles.checkedBox,
                                    ]}
                                />
                                <Text style={styles.optionText}>Shift 2 (2 PM - 6 PM)</Text>
                            </TouchableOpacity>

                            {/* <Pressable
                                style={styles.button}
                                onPress={() => closeModal()}
                            >
                                <Text style={styles.buttonText}>Close</Text>
                            </Pressable> */}
                            <GradientButton style={{ alignItems: 'center', width: '50%', alignSelf: 'center', justifyContent: 'center' }}>
                                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>Ok</Text>

                            </GradientButton>
                        </View>
                    </View>

                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        //flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        //backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',

    },
    modalView: {
        width: '80%',
        height: '100%',
        alignSelf: 'center',
        justifyContent: 'center'

    },
    content: {
        backgroundColor: '#2d3142',
        borderRadius: 10,
        padding: 20,
        elevation: 5,
        //width: '80%',

    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#fff',
        marginBottom: 15,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        padding: 10,
        borderRadius: 5,
    },
    selectedOption: {
        backgroundColor: '#4f5d75',
    },
    customCheckbox: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#fff',
        marginRight: 10,
    },
    checkedBox: {
        backgroundColor: '#6C63FF',
        borderColor: '#6C63FF',
    },
    optionText: {
        fontSize: 16,
        color: '#fff',
    },
    button: {
        marginTop: 10,
        backgroundColor: '#6C63FF',
        paddingVertical: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});

export default TelecallerShiftModal;
