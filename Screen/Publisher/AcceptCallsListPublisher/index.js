import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
} from 'react-native';

import TextBox from '../../../Components/textBox';
import {useUserInfo} from '../../../contexts/userInfo';
import {colors, SCREEN_WIDTH, spacing} from '../../../constants/appStyles';

import GlobleStyles from '../../../Styles/GlobleStyles';
import Loader from '../../../Components/loader';
import CallsListItem from './CallsListItem';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function AcceptCallsListPublisher(props) {
  const {user} = useUserInfo();

  const {data} = props?.navigation?.state?.params;
  //   console.log('CallsListPublisher', props, props.navigation.getParam('item'));

  //   props.navigation.state.params.item

  const [isLoading, setLoading] = useState(false);
  // const [data, setData] = useState([]);
  console.log('Call List ', data, props?.navigation);

  // useEffect(() => {
  //   if (
  //     mobile &&
  //     mpin &&
  //     project_id &&
  //     telecaller_id &&
  //     project_name &&
  //     telecaller_name &&
  //     project_type
  //   ) {
  //     getData();
  //   }
  // }, []);

  // const getData = () => {
  //   setLoading(true);

  //   getCallHistoryPublisher(
  //     mobile,
  //     mpin,
  //     project_id,
  //     telecaller_id,
  //     project_name,
  //     telecaller_name,
  //     project_type,
  //   )
  //     .then(data => {
  //       if (data.status) {
  //         // const Sent = data.responseData?.Sent || [];
  //         // let Received = data.responseData?.Received || [];

  //         // Received = Received.map(item => ({
  //         //   ...item,
  //         //   isReceived: true,
  //         // }));
  //         console.log("data",data)
  //         setData(data.responseData?.call_history);
  //       }
  //     })
  //     .catch(er => {
  //       console.log(er);
  //     })
  //     .finally(() => {
  //       console.log('Projects finally bllock');
  //       setLoading(false);
  //     });
  // };

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <View
        style={{
          flexDirection: 'row',
          width: '100%',

          zIndex: 99999,

          backgroundColor: colors.background,
          height: spacing(50),
          elevation: 15,
          borderBottomColor: colors.background3,
          borderBottomWidth: 2,
          top: spacing(20),
        }}>
        <View
          style={{
            width: '75%',
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingLeft: 20,
          }}>
          <TouchableOpacity
            onPress={() => {
              props.navigation.goBack();
            }}>
            <Ionicons
              name="chevron-back-outline"
              size={30}
              color={colors.white}
            />
          </TouchableOpacity>

          <Text
            style={{
              fontSize: spacing(18),
              fontWeight: 'bold',
              color: colors.white,
              marginLeft: 10,
            }}>
            {data.project_name}
          </Text>
        </View>
      </View>
      <ScrollView style={{flex: 1, width: '100%', marginTop: spacing(20)}}>
        {isLoading ? (
          <View style={GlobleStyles.loaderScreen}>
            <Loader large />
          </View>
        ) : data?.callList?.length ? (
          data?.callList?.map((item, index) => (
            <View>
              <CallsListItem item={item} isTelecaller={data?.isTelecaller} />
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
    fontSize: spacing(22),
    marginVertical: 5,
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
  TextInputStyle: {
    borderRadius: 10,
    borderColor: '#ced4da',
    // width:width-30,
    borderWidth: 1,
    marginLeft: 5,
    marginRight: 5,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: colors.white,
  },
});
