import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import { processLogin } from '../../../Services/RequestService';
import { useUserInfo } from '../../../contexts/userInfo';
// import { ActivityIndicator } from "react-native-paper";
import TextBox from '../../../Components/textBox';
import { colors, isIos, spacing } from '../../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import CustomTextInput from '../../../Components/CustomTextInput';
import RadioButtonGroup from '../../../Components/radioButtonGroups';

import DocumentPicker from 'react-native-document-picker';
import { LinkShareButton } from '../../../Components/LinkShareButton';
import { AddImage } from '../../../Components/AddImage';
import { TextArea } from '../../../Components/TextArea';
import { PropertyDetailsFlats } from './PropertyDetailsFlats';
import { PropertyAmenitiesFlats } from './PropertyAmenitiesFlats';
import { PropertyLocationFlats } from './PropertyLocationFlats';
import { PropertyMediaFlats } from './PropertyMediaFlats';
import { NavigationActions, StackActions } from 'react-navigation';
import HeaderProperty from '../../../Components/HeaderProperty';

export default function Flats(props) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { onLogin, fcmToken, user } = useUserInfo();
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selected, setSelected] = useState(1);

  const phone = user?.mobile;
  const mpin = user?.mpin;

  const projectId = props?.navigation?.state?.params?.projectId;

  function updateProperties() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({ routeName: 'MyProperties' })],
      }),
    );
  }

  console.log('projectId', projectId);
  return (
    <ScrollView
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: colors.background,
        marginTop: -30,
      }}>
      <HeaderProperty {...props} title="My Property" isHome={true}/>
      <KeyboardAvoidingView
        style={{
          // alignItems: 'center',
          flex: 1,
          paddingVe: 10,
          justifyContent: 'space-around',
          marginTop: isIos ? 40 : 20,
        }}>
        <View>
          {error && (
            <TextBox
              style={{
                fontSize: 16,
                margin: 15,
                color: '#f00',
                textAlign: 'center',
              }}>
              {errorMsg}
            </TextBox>
          )}
        </View>
        {selected === 1 ? (
          <PropertyDetailsFlats
            setSelected={value => setSelected(value)}
            selected={selected}
            projectId={projectId}
          />
        ) : selected === 2 ? (
          <PropertyAmenitiesFlats
            setSelected={value => setSelected(value)}
            selected={selected}
            projectId={projectId}
          />
        ) : selected === 3 ? (
          <PropertyLocationFlats
            setSelected={value => setSelected(value)}
            selected={selected}
            projectId={projectId}
          />
        ) : selected === 4 ? (
          <PropertyMediaFlats
            setSelected={value => setSelected(value)}
            selected={selected}
            projectId={projectId}
            updateProperties={() => updateProperties()}
          />
        ) : (
          <PropertyDetailsFlats
            setSelected={value => setSelected(value)}
            selected={selected}
            projectId={projectId}
          />
        )}
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inpuTitle: {
    margin: 20,
    fontSize: 30,
    color: colors.white,
    fontWeight: '500',
    width: '100%',
  },
});
