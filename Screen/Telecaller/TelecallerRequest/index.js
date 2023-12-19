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
import TabBar from '../../../Components/TabBar';
import {NavigationActions, StackActions} from 'react-navigation';
import TextBox from '../../../Components/textBox';
import {useUserInfo} from '../../../contexts/userInfo';
import {
  colors,
  HORIZONTAL_SPACE,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  spacing,
} from '../../../constants/appStyles';

import {telecallerRequestsToPublisher} from '../../../api/auth';
import Loader from '../../../Components/loader';
import TelecallerRequestItem from './TelecallerRequestItem';

export default function TelecallerRequest(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [showDialog, setShowDialog] = React.useState(false);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoading(true);
    telecallerRequestsToPublisher(phone, mpin)
      .then(data => {
        if (data.status) {
          const Received = data.responseData?.Received || [];
          let Sent = data.responseData?.Sent || [];

          Sent = Sent.map(item => ({
            ...item,
            isSent: true,
          }));
          setData([...Received, ...Sent]);
          // setData(data.responseData);
          // setData([
          //   {
          //     req_id: 34,
          //     telecaller_id: 20,
          //     project_id: 109,
          //     project_type: 're',
          //     customer_id: 20,
          //     req_status: 1,
          //     req_date: '2022-12-31 09:45:57',
          //     project_name: 'Project-K',
          //     telecaller_name: 'Ras',
          //     photo: '',
          //   },
          //   {
          //     req_id: 34,
          //     telecaller_id: 20,
          //     project_id: 109,
          //     project_type: 're',
          //     customer_id: 20,
          //     req_status: 1,
          //     req_date: '2022-12-31 09:45:57',
          //     project_name: 'Project-K',
          //     telecaller_name: 'Ras',
          //     photo: '',
          //   },
          // ]);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Telecaller Request');
        setLoading(false);
      });
  };

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            // marginHorizontal: 20,
          }}>
          {isLoading ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                flex: 1,
                height: SCREEN_HEIGHT - 200,
              }}>
              <Loader large />
            </View>
          ) : data.length ? (
            data.map((item, index) => (
              <View>
                <TelecallerRequestItem
                  item={item}
                  reRender={getData}
                  navigation={props.navigation}
                />
              </View>
            ))
          ) : (
            <View
              style={{
                flexDirection: 'row',
                borderRadius: 5,
                backgroundColor: colors.background2,
                marginHorizontal: 20,
                marginVertical: 5,
                // width: "80%",
                padding: 10,
                alignItems: 'center',
                // elevation: 2,
                justifyContent: 'center',
                flex: 1,
              }}>
              <TextBox style={{fontSize: 16, color: colors.white}}>
                No request from publisher
              </TextBox>
            </View>
          )}
        </View>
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
    fontSize: spacing(20),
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
});
