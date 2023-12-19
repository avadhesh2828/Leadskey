import React, {useEffect, useState} from 'react';
import {ScrollView, View} from 'react-native';
import {assignedTelecallersPublisher} from '../../../api/auth';
import Loader from '../../../Components/loader';
import TextBox from '../../../Components/textBox';
import {colors, SCREEN_HEIGHT} from '../../../constants/appStyles';
import {useUserInfo} from '../../../contexts/userInfo';
import GlobleStyles from '../../../Styles/GlobleStyles';
import MyTelecallersItem from './MyTelecallersItem';

export default function MyTelecallers(props) {
  const {user} = useUserInfo();
  const mobile = user?.mobile;
  const mpin = user?.mpin;

  const [isLoading, setLoading] = useState(true);
  const [telecallers, setTelecallers] = useState([]);

  const getData = () => {
    setLoading(true);
    assignedTelecallersPublisher(mobile, mpin)
      .then(data => {
        if (data.status) {
          const Received = data.responseData?.Received || [];
          let Sent = data.responseData?.Sent || [];

          Sent = Sent.map(item => ({
            ...item,
            isSent: true,
          }));
          setTelecallers([...Received, ...Sent]);

          //   // Change Responce here after testing
          //   setTelecallers([
          //     {
          //       req_id: 34,
          //       telecaller_id: 20,
          //       project_id: 109,
          //       project_type: 're',
          //       customer_id: 20,
          //       req_status: 0,
          //       req_date: '2022-12-31 09:45:57',
          //       project_name: 'Project-K',
          //       telecaller_name: 'Ras',
          //       photo: '',
          //     },
          //     {
          //       req_id: 34,
          //       telecaller_id: 20,
          //       project_id: 109,
          //       project_type: 're',
          //       customer_id: 20,
          //       req_status: 1,
          //       req_date: '2022-12-31 09:45:57',
          //       project_name: 'Project-K',
          //       telecaller_name: 'Ras',
          //       photo: '',
          //     },
          //     {
          //       req_id: 34,
          //       telecaller_id: 20,
          //       project_id: 109,
          //       project_type: 're',
          //       customer_id: 20,
          //       req_status: 2,
          //       req_date: '2022-12-31 09:45:57',
          //       project_name: 'Project-K',
          //       telecaller_name: 'Ras',
          //       photo: '',
          //     },
          //   ]);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <ScrollView
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: colors.background,
      }}>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}>
        {isLoading ? (
          <View style={GlobleStyles.loaderScreen}>
            <Loader large />
          </View>
        ) : telecallers.length ? (
          telecallers.map((item, index) => (
            <View>
              <MyTelecallersItem item={item} navigation={props.navigation} />
            </View>
          ))
        ) : (
          <View style={GlobleStyles.NoDataScreen}>
            <TextBox style={{fontSize: 16, color: colors.white}}>
              No Assigned Telecaller
            </TextBox>
          </View>
        )}
      </View>
    </ScrollView>
  );
}
