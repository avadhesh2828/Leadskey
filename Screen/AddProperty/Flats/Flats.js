import React, {useEffect, useState} from 'react';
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
import {processLogin} from '../../../Services/RequestService';
import {useUserInfo} from '../../../contexts/userInfo';
// import { ActivityIndicator } from "react-native-paper";
import TextBox from '../../../Components/textBox';
import {colors, isIos, spacing} from '../../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import CustomTextInput from '../../../Components/CustomTextInput';
import RadioButtonGroup from '../../../Components/radioButtonGroups';

import DocumentPicker from 'react-native-document-picker';
import {LinkShareButton} from '../../../Components/LinkShareButton';
import {AddImage} from '../../../Components/AddImage';
import {TextArea} from '../../../Components/TextArea';
import {PropertyDetailsFlats} from './PropertyDetailsFlats';
import {PropertyAmenitiesFlats} from './PropertyAmenitiesFlats';
import {PropertyLocationFlats} from './PropertyLocationFlats';
import {PropertyMediaFlats} from './PropertyMediaFlats';
import {NavigationActions, StackActions} from 'react-navigation';
import HeaderProperty from '../../../Components/HeaderProperty';
import {
  getAllPropertyDetailsData,
  getPropertyDetailsData,
} from '../../../api/auth';
import Loader from '../../../Components/loader';

export default function Flats(props) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const {onLogin, fcmToken, user} = useUserInfo();
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selected, setSelected] = useState(1);
  const [propertyData, setPropertyData] = useState();

  const phone = user?.mobile;
  const mpin = user?.mpin;

  const projectId = props?.navigation?.state?.params?.projectId;

  function updateProperties() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'MyProperties'})],
      }),
    );
  }

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    setLoading(true);
    getAllPropertyDetailsData(phone, mpin, projectId)
      .then(async data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let res = data?.responseData;
          setPropertyData(res);
          onSelectTab(res);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const onSelectTab = data => {
    // let filterData = data?.property_type.filter(
    //   (item, index) => !item.bhk || !item.area || !item.qty || !item.price,
    // );
    // console.log('filterData', filterData);
    if (!data?.property_type.length > 0) {
      setSelected(1);
      return false;
    } else if (!data?.amenities?.length > 0) {
      setSelected(2);
      return false;
    } else if (!data?.property_main?.pincode) {
      setSelected(3);
      return false;
    } else if (!data?.property_main?.image1) {
      setSelected(4);
      return false;
    } else {
      setSelected(1);
      return false;
    }
  };

  console.log('projectId', projectId);
  return (
    <ScrollView
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: colors.background,
        marginTop: -30,
      }}>
      <HeaderProperty {...props} title="My Property" isHome={true} />
      {loading && <Loader />}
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
            setLoading={value => setLoading(value)}
            loading={loading}
            selected={selected}
            projectId={projectId}
          />
        ) : selected === 2 ? (
          <PropertyAmenitiesFlats
            setSelected={value => setSelected(value)}
            setLoading={value => setLoading(value)}
            loading={loading}
            selected={selected}
            projectId={projectId}
          />
        ) : selected === 3 ? (
          <PropertyLocationFlats
            setSelected={value => setSelected(value)}
            setLoading={value => setLoading(value)}
            loading={loading}
            selected={selected}
            projectId={projectId}
          />
        ) : selected === 4 ? (
          <PropertyMediaFlats
            setSelected={value => setSelected(value)}
            setLoading={value => setLoading(value)}
            loading={loading}
            selected={selected}
            projectId={projectId}
            updateProperties={() => updateProperties()}
          />
        ) : (
          <PropertyDetailsFlats
            setSelected={value => setSelected(value)}
            setLoading={value => setLoading(value)}
            loading={loading}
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
