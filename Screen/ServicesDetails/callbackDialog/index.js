import React, {useState} from 'react';
import {View, TextInput} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';
import PopupView from '../../../Components/popup';
import Button from '../../../Components/button';
import {colors, fontSizes, spacing} from '../../../constants/appStyles';
import TextBox from '../../../Components/textBox';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {callBackRequests} from '../../../api/auth';
import Toast from 'react-native-toast-message';

const CallBackDialog = props => {
  const {project_id, publisher_id, requested_cust_id, setShowCallback} = props;
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState({});
  const [message, setMessage] = useState('Please call me back');
  const [validate, setValidate] = useState(true);

  const setcallBackRequests = () => {
    setLoading(true);
    console.log(
      'setcallBackRequests data ',
      project_id,
      publisher_id,
      requested_cust_id,
      message,
    );
    if (message === '') {
      setValidate(false);
      setLoading(false);
      return;
    }
    callBackRequests(project_id, publisher_id, requested_cust_id, message)
      .then(data => {
        if (data.status) {
          // setData(data.responseData);
          setShowCallback(false);
          Toast.show({
            type: 'success',
            text1: data.message,
          });
          console.log(
            'Real Estate Projects Details in RealEstateDetails  ',
            data,
          );
        } else {
          Toast.show({
            type: 'error',
            text1: 'Request failed!',
          });
        }
      })
      .catch(er => {
        console.log(er);
        Toast.show({
          type: 'error',
          text1: 'Requested API failed!',
        });
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setValidate(true);
        setLoading(false);
      });
  };

  return (
    <PopupView
      onRequestClose={props.onRequestClose}
      visible={props.visible}
      cardStyle={styles.cardStyle}>
      <View
        style={{
          paddingVertical: spacing(10),
          backgroundColor: colors.background,
          borderRadius: spacing(20),
        }}>
        <View
          style={{
            paddingHorizontal: spacing(20),
            borderBottomColor: colors.lightGray,
            borderBottomWidth: 0.5,
            paddingBottom: spacing(15),
          }}>
          <TextBox
            style={{
              fontSize: fontSizes.body1,
              color: colors.white,
            }}
            type="body1">
            {props.title}
          </TextBox>
        </View>
        <View
          style={{paddingHorizontal: spacing(20), marginVertical: spacing(20)}}>
          <TextBox color="white">Message: </TextBox>
          <TextInput
            value={message}
            onChangeText={setMessage}
            selectionColor={colors.primary}
            placeholder="Please enter message"
            placeholderTextColor={colors.white}
            // keyboardType="numeric"
            multiline
            style={{
              paddingHorizontal: 20,
              borderRadius: 10,
              backgroundColor: colors.background2,
              borderWidth: 1,
              fontSize: 12,
              borderColor: validate ? colors.primary : colors.red,
              textAlign: 'left',
              color: colors.white,
              padding: 5,
              // margin: 10,
              marginTop: spacing(15),
              minHeight: spacing(80),
              maxHeight: spacing(200),
              // width: '80%',
            }}
          />
        </View>

        <View style={styles.buttons}>
          <Button
            disabled={isLoading}
            loading={isLoading}
            onPress={() => {
              setcallBackRequests();
            }}
            style={styles.button}>
            {props.confirmText}
          </Button>
        </View>
      </View>
    </PopupView>
  );
};

CallBackDialog.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: false,
  showIcon: false,
};

CallBackDialog.propTypes = {
  cancelText: PropTypes.string,
  confirmText: PropTypes.string,
  onRequestClose: PropTypes.func,
  onConfirm: PropTypes.func,
  onCancel: PropTypes.func,
  loading: PropTypes.bool,
  title: PropTypes.string,
  hideCancel: PropTypes.bool,
  showIcon: PropTypes.bool,
};

export default CallBackDialog;
