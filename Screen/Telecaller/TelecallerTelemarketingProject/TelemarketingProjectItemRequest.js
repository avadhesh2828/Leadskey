import React, {useEffect, useState} from 'react';
import {View, Image, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {colors, SCREEN_WIDTH, spacing} from '../../../constants/appStyles';

import {getRequestStatus, sendTelecallerReqest} from '../../../api/auth';
import {useUserInfo} from '../../../contexts/userInfo';
import Loader from '../../../Components/loader';
import WhatsAppButton from '../../../Components/button/whatsAppButton';
import PhoneCallButton from '../../../Components/button/phoneCallButton';
import TextBox from '../../../Components/textBox';

export default function TelemarketingProjectItemRequest(props) {
  const item = props.item;
  console.log('item is ', item);
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [request, setRequest] = useState(false);
  const project_id = item?.id;
  const publisher_id = item?.posted_by;
  const [project_type, setProject_type] = useState('');
  const posted_by = item?.posted_by;

  const getData = () => {
    if (item?.isRealEstate === true) {
      setProject_type('re');
      getRequestStatus(phone, mpin, project_id, 're', publisher_id)
        .then(data => {
          if (data.status) {
            if (data.responseData[0]?.project_id) {
              setRequest(true);
            }
            console.log('getStatusreProject', data);
          }
          setData(data);
        })
        .catch(er => {
          console.log(er);
          setRequest(false);
          setData(er);
        })
        .finally(() => {
          // console.log('Projects finally bllock');
        });
    } else {
      setProject_type('pr');
      getRequestStatus(phone, mpin, project_id, 'pr', publisher_id)
        .then(data => {
          setData(data);
          if (data.status) {
            if (data.responseData[0]?.project_id) {
              setRequest(true);
            }
            console.log('getStatusprProject', data);
          }
        })
        .catch(er => {
          console.log(er);
          setRequest(false);
          setData(er);
        })
        .finally(() => {
          // console.log('Projects finally bllock');
        });
    }
  };
  useEffect(() => {
    getData();
  }, []);

  const sendReqest = () => {
    setLoading(true);
    sendTelecallerReqest(phone, mpin, project_id, project_type, posted_by)
      .then(data => {
        if (data.status) {
          setData(data.responseData);
          setRequest(true);
          console.log('sendTelecallerReqest', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        // console.log('Projects finally bllock');
        setLoading(false);
      });
  };

  return (
    <View style={{paddingTop: spacing(8)}}>
      {/* <TextBox>{JSON.stringify(data)}</TextBox> */}
      {request ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            marginVertical: spacing(15),
          }}>
          <View
            style={{
              borderWidth: 1,
              borderColor: colors.gray2,
              borderRadius: spacing(10),
              flexDirection: 'row',
              paddingVertical: spacing(5),
              paddingHorizontal: spacing(10),
              alignItems: 'center',
            }}>
            <Text style={{color: colors.gray2, fontWeight: 'bold'}}>
              Request Sent
            </Text>
          </View>
          {/* Need 2023 */}

          {/* //need to update item?.mobile field */}
          <WhatsAppButton WhatsAppNumber={item?.publisher_mobile} />
          <PhoneCallButton mobile={item?.publisher_mobile} />
        </View>
      ) : (
        <TouchableOpacity
          style={{alignItems: 'center'}}
          onPress={() => sendReqest()}>
          <View
            style={{
              borderWidth: 1,
              borderColor: colors.MediumSlateBlue,
              borderRadius: spacing(10),
              flexDirection: 'row',
              paddingVertical: spacing(5),
              paddingHorizontal: spacing(10),
              alignItems: 'center',
            }}>
            {isLoading ? (
              <Loader />
            ) : (
              <Text style={{color: colors.MediumSlateBlue, fontWeight: 'bold'}}>
                Request
              </Text>
            )}
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}
