import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {NavigationActions, StackActions} from 'react-navigation';
import {checkTelecallingStatus} from '../../api/auth';
import GradientButton from '../../Components/button/gradientButton';
import PhoneCallButton from '../../Components/button/phoneCallButton';
import ConfirmationDialog from '../../Components/confirmationDialog';
import TextBox from '../../Components/textBox';
import {
  colors,
  fontSize,
  HORIZONTAL_SPACE,
  SCREEN_WIDTH,
  spacing,
} from '../../constants/appStyles';
import GlobleStyles from '../../Styles/GlobleStyles';

export default function LeadsItem(props) {
  const {item} = props;
  console.log('LeadsItem', item);

  const [showDialog, setShowDialog] = React.useState(false);
  const [dialogMsg, setDialogMsg] = useState('');

  return (
    <View style={[GlobleStyles.scrollItem, {flexDirection: 'row'}]}>
      <View style={GlobleStyles.scrollItemViewImage}>
        <Image
          style={GlobleStyles.scrollItemImage}
          source={require('../../assets/realestate/image-2.jpg')}
        />
      </View>
      <View
        style={{
          alignItems: 'flex-start',
          justifyContent: 'center',
          // margin: spacing(10),
          paddingHorizontal: spacing(5),
          flex: 1,
        }}>
        <TextBox
          style={{
            fontSize: 16,
            color: colors.white,
          }}>
          {item.project_name}
        </TextBox>
        <TextBox
          style={{
            fontSize: 10,
            color: colors.white,
          }}>
          {item.estd_year}
        </TextBox>
        <TextBox
          style={{
            fontSize: 12,
            color: colors.white,
          }}>
          {item.pp_presentation}
        </TextBox>
      </View>

      <View
        style={{
          alignItems: 'center',

          justifyContent: 'center',
          //   marginLeft: spacing(8),
        }}>
        <GradientButton
          onPress={() => {
            {
              item.status === 2
                ? setDialogMsg('Add Trip Details')
                : setDialogMsg('This pop up is under developing');
            }

            setShowDialog(true);
          }}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 0,
          }}>
          <TextBox
            style={{
              fontSize: fontSize(14),
              fontWeight: 'bold',
              color: 'white',
            }}>
            {item.status === 1
              ? 'Call'
              : item.status === 2
              ? 'Send'
              : item.status === 3
              ? 'View'
              : item.status === 4
              ? 'View'
              : null}
          </TextBox>
        </GradientButton>
      </View>

      <ConfirmationDialog
        visible={showDialog}
        onRequestClose={() => setShowDialog(false)}
        confirmText="OK"
        hideCancel={true}
        title={dialogMsg}
        onConfirm={() => {
          setShowDialog(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    margin: 10,
    width: SCREEN_WIDTH - 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginTop: 20,
  },
  touchStyle: {
    borderRadius: 15,
    backgroundColor: colors.background,
    elevation: 8,
    width: (SCREEN_WIDTH - 100) / 3,
    height: (SCREEN_WIDTH - 100) / 3,
    // paddingHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lableText: {
    color: colors.white,
    fontSize: spacing(14),
    marginVertical: 3,
  },
  sublabelText: {
    color: colors.white,
    fontSize: 10,
    marginTop: 5,
  },
  imageStyle: {
    width: 25,
    height: 25,
  },
});
