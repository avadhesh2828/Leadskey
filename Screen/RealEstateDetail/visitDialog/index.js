import React, {useState} from 'react';
import {View, TextInput, TouchableOpacity, Text} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';
import PopupView from '../../../Components/popup';
import Button from '../../../Components/button';
import {colors, fontSizes, spacing} from '../../../constants/appStyles';
import TextBox from '../../../Components/textBox';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DatePicker from 'react-native-date-picker';
import {dateFormatYYYYMMDD} from '../../../util/DateFormat';
import timeFormat from '../../../util/TimeFormat';
import {siteVisitRequest} from '../../../api/auth';
import Toast from 'react-native-toast-message';

const SiteVisitDialog = props => {
  const {project_id, publisher_id, requested_cust_id, setShowSiteVisit} = props;
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState({});
  const [message, setMessage] = useState('Please call me back');
  const [dateConst, setDateConst] = useState('');
  const [open, setOpen] = useState(false);
  const [timeConst, setTimeConst] = useState('');
  const [openTime, setOpenTime] = useState(false);
  const [location, setLocation] = useState('');
  const trip_time = timeFormat(timeConst);
  const trip_date = dateFormatYYYYMMDD(dateConst);
  const [validate, setValidate] = useState(0);

  const setsiteVisitRequest = () => {
    setLoading(true);
    console.log(
      'setsiteVisitRequest data ',
      project_id,
      publisher_id,
      requested_cust_id,
      location,
      trip_time,
      trip_date,
    );
    if (trip_date === '') {
      setValidate(1);
      setLoading(false);
      return;
    } else if (trip_time === '') {
      setValidate(2);
      setLoading(false);
      return;
    } else if (location === '') {
      setValidate(3);
      setLoading(false);
      return;
    }

    siteVisitRequest(
      project_id,
      publisher_id,
      requested_cust_id,
      location,
      trip_time,
      trip_date,
    )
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
          <TextBox color="white">Trip Date: </TextBox>
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: 10,
            }}
            onPress={() => setOpen(true)}>
            <View style={{marginRight: -30, zIndex: 10, marginTop: -10}}>
              <Ionicons name="calendar-outline" color="white" size={20} />
            </View>
            <Text
              style={{
                paddingHorizontal: 20,
                borderRadius: 10,
                backgroundColor: colors.background2,
                borderWidth: 1,
                fontSize: 16,
                borderColor: validate == 1 ? colors.red : colors.primary,
                textAlign: 'left',
                color: colors.white,
                padding: 5,
                paddingLeft: 40,
                marginTop: spacing(10),
                marginBottom: spacing(20),
                // width: '100%',
                flex: 1,
              }}>
              {' '}
              {dateFormatYYYYMMDD(dateConst)}
            </Text>
            <DatePicker
              modal
              mode="date"
              open={open}
              minimumDate={new Date()}
              date={dateConst || new Date()}
              onConfirm={date => {
                setOpen(false);
                setDateConst(date);
                console.log('date', date, typeof date, dateConst);
              }}
              onCancel={() => {
                setOpen(false);
              }}
            />
            {/* <TextInput
              // value={message}
              // onChangeText={setMessage}
              selectionColor={colors.primary}
              // placeholder="Please enter message"
              placeholderTextColor={colors.white}
              style={{
                paddingHorizontal: 20,
                borderRadius: 10,
                backgroundColor: colors.background2,
                borderWidth: 1,
                fontSize: 12,
                borderColor: colors.primary,
                textAlign: 'left',
                color: colors.white,
                padding: 5,
                marginTop: spacing(10),
                marginBottom: spacing(20),
                // width: '100%',
                flex: 1,
              }}
            /> */}
          </TouchableOpacity>
          <TextBox color="white">Time: </TextBox>
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: 10,
            }}
            onPress={() => setOpenTime(true)}>
            <View style={{marginRight: -30, zIndex: 10, marginTop: -10}}>
              <Ionicons name="time" color="white" size={20} />
            </View>
            <Text
              style={{
                paddingHorizontal: 20,
                borderRadius: 10,
                backgroundColor: colors.background2,
                borderWidth: 1,
                fontSize: 16,
                borderColor: validate == 2 ? colors.red : colors.primary,
                textAlign: 'left',
                color: colors.white,
                padding: 5,
                paddingLeft: 40,
                marginTop: spacing(10),
                marginBottom: spacing(20),
                // width: '100%',
                flex: 1,
              }}>
              {' '}
              {timeFormat(timeConst)}
            </Text>
            <DatePicker
              modal
              mode="time"
              open={openTime}
              date={timeConst || new Date()}
              // timeZoneOffsetInMinutes={-330}
              // is24hourSource="locale"
              onConfirm={date => {
                setOpenTime(false);
                setTimeConst(date);
                console.log('Time', date, typeof date, timeConst);
              }}
              onCancel={() => {
                setOpenTime(false);
              }}
            />
          </TouchableOpacity>
          {/* <View>
            <TextInput
              // value={message}
              // onChangeText={setMessage}
              selectionColor={colors.primary}
              // placeholder="Please enter message"
              placeholderTextColor={colors.white}
              style={{
                paddingHorizontal: 20,
                borderRadius: 10,
                backgroundColor: colors.background2,
                borderWidth: 1,
                fontSize: 12,
                borderColor: colors.primary,
                textAlign: 'left',
                color: colors.white,
                padding: 5,
                marginTop: spacing(10),
                marginBottom: spacing(20),
              }}
            />
          </View> */}
          <TextBox color="white">Pickup Location: </TextBox>
          <TextInput
            value={location}
            onChangeText={setLocation}
            selectionColor={colors.primary}
            // placeholder="Please enter message"
            placeholderTextColor={colors.white}
            multiline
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

SiteVisitDialog.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: false,
  showIcon: false,
};

SiteVisitDialog.propTypes = {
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

export default SiteVisitDialog;
