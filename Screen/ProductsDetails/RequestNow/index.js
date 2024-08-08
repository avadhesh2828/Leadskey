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
import {
  requestProduct,
  siteVisitRequest,
  updateRequestBookNowDetails,
} from '../../../api/auth';
import Toast from 'react-native-toast-message';
import {useUserInfo} from '../../../contexts/userInfo';
// import CustomRadioButtonGroups from '../../../Components/CustomRadioButtonGroups';
import RadioButtonGroups from '../../../Components/radioButtonGroups';

const options = [
  {title: '1-5', value: '1-5'},
  {title: '6-50', value: '6-50'},
  {title: '51-499', value: '51-499'},
  {title: '500-999', value: '500-999'},
  {title: '1000-4999', value: '1000-4999'},
  {title: '5k above', value: '5k above'},
];

const RequestNow = props => {
  const {service_id, setShowSiteVisit, product_id, user_id, type} = props;
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [description, setDescription] = useState('');
  const [validate, setValidate] = useState(0);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selected, setSelected] = useState(options[0].value);

  const setsiteVisitRequest = async () => {
    setLoading(true);

    if (!selected && props.title === 'Wholesale Products') {
      setError(true);
      setErrorMsg('Please select quantity');
      setLoading(false);
      return;
    } else if (description === '') {
      setError(true);
      setErrorMsg('Please enter description');
      setLoading(false);
      return;
    }

    let body = {
      mobile: phone,
      mpin: mpin,
      product_id: product_id,
      user_id: user_id,
      description: description,
    };
    await requestProduct(
      props.title === 'Wholesale Products'
        ? {...body, quantity: selected}
        : body,
    )
      .then(data => {
        if (data.status) {
          // setData(data.responseData);
          Toast.show({
            type: 'success',
            text1: 'Request sent successfully',
          });
          console.log(
            'Real Estate Projects Details in RealEstateDetails  ',
            data,
          );
          setShowSiteVisit(false);
          setDescription('');
          setSelected(options[0]);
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
          {props.title === 'Wholesale Products' ? (
            <RadioButtonGroups
              title={'Quantity'}
              selected={selected}
              setSelected={setSelected}
              options={options}
            />
          ) : null}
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
        {error && (
          <TextBox
            style={{
              fontSize: 12,
              marginTop: 10,
              color: '#f00',
              textAlign: 'center',
            }}>
            {errorMsg}
          </TextBox>
        )}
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
