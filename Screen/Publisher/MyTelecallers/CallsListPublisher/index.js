import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';

import TextBox from '../../../../Components/textBox';
import {useUserInfo} from '../../../../contexts/userInfo';
import {
  colors,

  SCREEN_WIDTH,
  spacing,
} from '../../../../constants/appStyles';

import GlobleStyles from '../../../../Styles/GlobleStyles';
import Loader from '../../../../Components/loader';
import CallsListItem from './CallsListItem';
import {getCallHistoryPublisher} from '../../../../api/auth';

export default function CallsListPublisher(props) {
  const {user} = useUserInfo();

  const {item}  =props?.navigation?.state?.params;
  //   console.log('CallsListPublisher', props, props.navigation.getParam('item'));

  //   props.navigation.state.params.item

  const mobile = user?.mobile;
  const mpin = user?.mpin;
  const project_id = item?.project_id;
  const telecaller_id = item?.telecaller_id;
  const project_name = item?.project_name;
  const telecaller_name = item?.telecaller_name;
  const project_type = item?.project_type;

  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  console.log(
   "Call List ",item,props?.navigation)

  useEffect(() => {
    if (
      mobile &&
      mpin &&
      project_id &&
      telecaller_id &&
      project_name &&
      telecaller_name &&
      project_type
    ) {
      getData();
    }
  }, []);

  const getData = () => {
    setLoading(true);

    getCallHistoryPublisher(
      mobile,
      mpin,
      project_id,
      telecaller_id,
      project_name,
      telecaller_name,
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
          console.log("data",data)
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
              <CallsListItem item={item} getData={getData} />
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
