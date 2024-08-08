import React, {useState} from 'react';
import {View, TextInput, TouchableOpacity, Text} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';
import PopupView from '../../../Components/popup';
import Button from '../../../Components/button';
import {colors, fontSizes, spacing} from '../../../constants/appStyles';
import TextBox from '../../../Components/textBox';
import {dateFormatYYYYMMDD} from '../../../util/DateFormat';
import timeFormat from '../../../util/TimeFormat';
import {siteVisitRequest, updateRequestBookNowDetails} from '../../../api/auth';
import Toast from 'react-native-toast-message';
import {useUserInfo} from '../../../contexts/userInfo';

const RequestNow = props => {
  const {service_id, setShowSiteVisit} = props;
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [description, setDescription] = useState('');
  const [validate, setValidate] = useState(0);

  const setsiteVisitRequest = () => {
    setLoading(true);

    if (mobile === '') {
      setValidate(1);
      setLoading(false);
      return;
    } else if (name === '') {
      setValidate(2);
      setLoading(false);
      return;
    } else if (email === '') {
      setValidate(3);
      setLoading(false);
      return;
    } else if (description === '') {
      setValidate(4);
      setLoading(false);
      return;
    }

    updateRequestBookNowDetails({
      mobile: phone,
      mpin: mpin,
      service_id: service_id,
      cust_name: name,
      cust_mobile: mobile,
      cust_email: email,
      cust_desc: description,
    })
      .then(data => {
        if (data.status) {
          // setData(data.responseData);
          Toast.show({
            type: 'success',
            text1: data.message,
          });
          console.log(
            'Real Estate Projects Details in RealEstateDetails  ',
            data,
          );
          setShowSiteVisit(false);
          setDescription('');
          setMobile('');
          setEmail(''), setName('');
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
          text1: 'Requested API failed !',
        });
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setValidate(0);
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
          <TextBox color="white">Mobile:</TextBox>
          <TextInput
            value={mobile}
            onChangeText={setMobile}
            selectionColor={colors.primary}
            placeholder="Please enter mobile"
            placeholderTextColor={colors.white}
            maxLength={10}
            keyboardType="number-pad"
            style={{
              paddingHorizontal: 20,
              borderRadius: 10,
              backgroundColor: colors.background2,
              borderWidth: 1,
              fontSize: 12,
              borderColor: validate == 1 ? colors.red : colors.primary,
              textAlign: 'left',
              color: colors.white,
              padding: 5,
              marginTop: spacing(10),
              marginBottom: spacing(20),
            }}
          />
          <TextBox color="white">Email:</TextBox>
          <TextInput
            value={email}
            onChangeText={setEmail}
            selectionColor={colors.primary}
            placeholder="Please enter email"
            placeholderTextColor={colors.white}
            style={{
              paddingHorizontal: 20,
              borderRadius: 10,
              backgroundColor: colors.background2,
              borderWidth: 1,
              fontSize: 12,
              borderColor: validate == 2 ? colors.red : colors.primary,
              textAlign: 'left',
              color: colors.white,
              padding: 5,
              marginTop: spacing(10),
              marginBottom: spacing(20),
            }}
          />

          <TextBox color="white">Name: </TextBox>
          <TextInput
            value={name}
            onChangeText={setName}
            selectionColor={colors.primary}
            placeholder="Please enter name"
            placeholderTextColor={colors.white}
            style={{
              paddingHorizontal: 20,
              borderRadius: 10,
              backgroundColor: colors.background2,
              borderWidth: 1,
              fontSize: 12,
              borderColor: validate == 3 ? colors.red : colors.primary,
              textAlign: 'left',
              color: colors.white,
              padding: 5,
              marginTop: spacing(10),
              marginBottom: spacing(20),
            }}
          />

          <TextBox color="white">Description: </TextBox>
          <TextInput
            value={description}
            onChangeText={setDescription}
            selectionColor={colors.primary}
            placeholder="Please enter description"
            placeholderTextColor={colors.white}
            multiline
            style={{
              paddingHorizontal: 20,
              borderRadius: 10,
              backgroundColor: colors.background2,
              borderWidth: 1,
              fontSize: 12,
              borderColor: validate == 4 ? colors.red : colors.primary,
              textAlign: 'left',
              color: colors.white,
              padding: 5,
              marginTop: spacing(10),
              minHeight: spacing(80),
              maxHeight: spacing(200),
            }}
          />
        </View>

        <View style={styles.buttons}>
          <Button
            disabled={isLoading}
            loading={isLoading}
            onPress={() => {
              setsiteVisitRequest();
            }}
            style={styles.button}>
            {props.confirmText}
          </Button>
        </View>
      </View>
    </PopupView>
  );
};

RequestNow.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: false,
  showIcon: false,
};

RequestNow.propTypes = {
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

export default RequestNow;
