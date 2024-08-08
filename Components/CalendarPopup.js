import React from 'react';
import FAIcon from 'react-native-vector-icons/FontAwesome';
import {View, Text} from 'react-native';
import {colors, spacing} from '../constants/appStyles';
import {Calendar} from 'react-native-calendars';
import {HeaderTab} from '../Screen/ShareAndEarnUser';

FAIcon.loadFont();

const CalendarPopup = ({
  calendarRef,
  selectedDates,
  handleDateClicked,
  onRequestClose,
  onRequestConfirm,
  visible,
}) => {
  return (
    <View
      style={{
        borderRadius: 20,
        padding: spacing(10),
        backgroundColor: 'white',
        marginHorizontal: spacing(10),
      }}>
      <Text
        style={{
          color: colors?.background,
          textAlign: 'center',
          fontSize: 16,
          fontWeight: 'bold',
        }}>
        Select Date
      </Text>
      <Calendar
        ref={calendarRef}
        markingType={'period'}
        enableSwipeMonths
        markedDates={selectedDates}
        onDayPress={date => handleDateClicked(date)}
        theme={{
          backgroundColor: '#ffffff',
          calendarBackground: '#ffffff',
          selectedDayBackgroundColor: colors.background3,
          selectedDayTextColor: colors.background3,
          arrowColor: colors.background3,
        }}
        // onDayLongPress={()=>}
        // maxDate={moment().format('YYYY-MM-DD')}
      />
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <HeaderTab
          selected={1}
          value={1}
          onPress={() => onRequestClose()}
          title={'Cancel'}
        />
        <HeaderTab
          selected={2}
          value={2}
          onPress={() => onRequestConfirm()}
          title={'Confirm'}
        />
      </View>
    </View>
  );
};

export default CalendarPopup;
