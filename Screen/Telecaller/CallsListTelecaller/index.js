import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import TextBox from '../../../Components/textBox';
import {useUserInfo} from '../../../contexts/userInfo';
import {colors} from '../../../constants/appStyles';
import GlobleStyles from '../../../Styles/GlobleStyles';
import Loader from '../../../Components/loader';
import CallsListItem from './CallsListItem';
import {getCallHistoryTelecaller} from '../../../api/auth';

export default function CallsListTelecaller(props) {
  const {user} = useUserInfo();

  const item = props?.navigation?.getParam('item');

  //   console.log('CallsListTelecaller', props, props.navigation.getParam('item'));

  //   props.navigation.state.params.item

  const mobile = user?.mobile;
  const mpin = user?.mpin;
  const project_id = item?.project_id;
  const telecaller_id = item?.telecaller_id;
  const project_name = item?.project_name;
  const publisher_name = item?.publisher_name;
  const project_type = item?.project_type;

  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  console.log(
    'hbjghHJ',
    mobile,
    mpin,
    project_id,
    telecaller_id,
    project_name,
    publisher_name,
    project_type,
  );

  useEffect(() => {
    if (
      mobile &&
      mpin &&
      project_id &&
      telecaller_id &&
      project_name &&
      publisher_name &&
      project_type
    ) {
      getData();
    }
  }, []);

  const getData = () => {
    setLoading(true);

    getCallHistoryTelecaller(
      mobile,
      mpin,
      project_id,
      telecaller_id,
      project_name,
      publisher_name,
      project_type,
    )
      .then(data => {
        if (data.status) {
          // const Sent = data.responseData?.Sent || [];
          // let Received = data.responseData?.Received || [];

          // Received = Received.map(item => ({
          //   ...item,
          //   isReceived: true,
          // }));
          setData(data.responseData?.call_history);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        {isLoading ? (
          <View style={GlobleStyles.loaderScreen}>
            <Loader large />
          </View>
        ) : data.length ? (
          data.map((item, index) => (
            <View>
              <CallsListItem item={item} />
            </View>
          ))
        ) : (
          <View style={GlobleStyles.NoDataScreen}>
            <TextBox style={{fontSize: 16, color: colors.white}}>
              Call data not available
            </TextBox>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({});
