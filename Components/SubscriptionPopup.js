import React, {useState} from 'react';
import {View, Text, Modal, TouchableOpacity, StyleSheet} from 'react-native';

import {ActivityIndicator} from 'react-native-paper';
import TextBox from './textBox';
import {colors, packsColor} from '../constants/appStyles';

const SubscriptionPopup = ({
  amount,
  pay_type,
  subscriptions,
  modalVisible,
  setModalVisible,
  onPressPackage,
  isLoading,
  setIsPackLoading,
  isPackLoading,
  isMessage,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <TextBox
            style={{
              textAlign: 'center',
              fontSize: 18,
              // marginBottom: 20,
              color: colors.white,
              fontWeight: '700',
              marginVertical: 10,
            }}>
            Select Package
          </TextBox>
          {isLoading ? (
            <ActivityIndicator size={'large'} color={colors.white} />
          ) : subscriptions?.length > 0 ? (
            subscriptions?.map((item, index) => (
              <View
                style={{
                  backgroundColor: Number(index)
                    ? packsColor[Number(index)]
                    : 'red',

                  marginTop: 5,
                  borderRadius: 10,
                  flexDirection: 'row',
                }}>
                <View
                  style={{
                    // flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    paddingLeft: 15,
                    flexDirection: 'column',
                    flex: 1,
                    paddingVertical: 15,
                  }}>
                  <TextBox
                    style={{
                      textAlign: 'center',
                      fontSize: 14,
                      // marginBottom: 20,
                      color: colors.white,
                    }}>
                    {item?.package_name?.toUpperCase()}
                  </TextBox>
                  <TextBox
                    style={{
                      textAlign: 'center',
                      fontSize: 14,
                      // marginBottom: 20,
                      color: colors.white,
                    }}>
                    {item?.duration} Months
                  </TextBox>
                </View>
                <View
                  style={{
                    flex: 1,
                    // backgroundColor: 'red',
                    alignItems: 'flex-start',
                    padding: 10,
                  }}>
                  <View
                    style={{
                      backgroundColor: colors.background3,
                      width: '80%',
                      flex: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      // height: 50,
                      // width: 50,
                      borderRadius: 25,
                      // marginHorizontal: 15,
                    }}>
                    <TextBox
                      bold
                      style={{
                        textAlign: 'center',
                        fontSize: 16,
                        color: Number(index)
                          ? packsColor[Number(index)]
                          : 'red',
                      }}>
                      ₹ {item.subscription_fee}
                    </TextBox>
                  </View>
                </View>
                <View
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    backgroundColor: colors.background3,
                    alignItems: 'center',

                    padding: 20,
                    // paddingRight: 20,
                  }}>
                  <TouchableOpacity
                    style={{
                      paddingHorizontal: 5,
                      width: undefined,
                      minWidth: 100,
                      borderWidth: 1,
                      borderColor: Number(index)
                        ? packsColor[Number(index)]
                        : 'red',
                      flex: 1,
                      justifyContent: 'center',
                    }}
                    // onPress={() => debounce(item)}
                    onPress={() => onPressPackage(item)}>
                    {/* {isPackLoading ? (
                      <ActivityIndicator
                        size={'large'}
                        color={
                          Number(index) ? packsColor[Number(index)] : 'red'
                        }
                      />
                    ) : ( */}
                    <TextBox
                      style={{
                        textAlign: 'center',
                        fontSize: 12,
                        color: Number(index)
                          ? packsColor[Number(index)]
                          : 'red',
                      }}>
                      Pay Now
                    </TextBox>
                    {/* )} */}
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <TextBox
              style={{
                textAlign: 'center',
                fontSize: 18,
                // marginBottom: 20,
                color: colors.white,
                fontWeight: '700',
                marginVertical: 10,
              }}>
              No Package
            </TextBox>
          )}
          <TouchableOpacity onPress={() => setModalVisible(false)}>
            <Text style={styles.closeButton}>Close</Text>
          </TouchableOpacity>
          {isMessage ? (
            <Text style={styles.closeButton}>{isMessage}</Text>
          ) : null}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 20,
  },
  modalContent: {
    width: '100%',
    padding: 20,
    borderRadius: 10,
    backgroundColor: colors.background,
    alignItems: 'center',
  },
  subscriptionItem: {
    width: '100%',
    marginVertical: 10,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  packageName: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  payNowButton: {
    color: 'blue',
    marginTop: 5,
  },
  closeButton: {
    color: 'red',
    marginTop: 15,
  },
});

export default SubscriptionPopup;
