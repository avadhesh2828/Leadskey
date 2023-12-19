import React, {useEffect, useState} from 'react';
import {
  View,
  Button,
  Image,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import {useUserInfo} from '../contexts/userInfo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {getProjectInvPer, getProject} from '../api/auth';
import {colors} from '../constants/appStyles';
import getAppConfig from '../config/appconfig';

export default function ProjectTableElement(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const item = props.item;
  console.log('Props in ProjectComponent', props.item);
  const [isLoading1, setLoading1] = useState(true);
  const [data, setData] = useState([]);
  const [isLoading2, setLoading2] = useState(true);
  const [tot_invest_perc, settot_invest_perc] = useState('...');
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const project_id = item.id;

  const getData1 = () => {
    setLoading1(true);
    getProject(phone, mpin, project_id)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          // setData(data.responseData);
          setData(data.responseData);
          console.log('get-project response', data.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading1(false);
      });
  };

  const getData2 = () => {
    setLoading2(true);
    getProjectInvPer(phone, mpin, project_id)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          // setData(data.responseData);
          settot_invest_perc(data.responseData.tot_invest_perc);
          console.log('Invested % for popular Projects ', data.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading2(false);
      });
  };

  useEffect(() => {
    getData1();
    getData2();
  }, []);

  return (
    <View
      style={{
        flexDirection: 'row',
        borderRadius: 15,
        backgroundColor: colors.purple,
        // marginTop: 10,
        // marginVertical: 10,
        width: 'auto',
        padding: 10,
        paddingTop: 10,
        alignItems: 'center',
        // borderBottomWidth:(data.length === index+1)?0:1,
        // borderTopWidth:1,
        // borderColor:colors.gray,
        // elevation: 2,
      }}>
      <View
        style={{
          borderRadius: 50,
          height: 60,
          width: 60,
          overflow: 'hidden',
          elevation: 2,
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: 20,
        }}>
        <Image
          style={{width: 60, height: 60, resizeMode: 'cover'}}
          source={{
            uri: `${siteBaseUrl}/public/logos/${item.project_logo}`,
          }}
        />
      </View>
      <View style={{width: '40%', justifyContent: 'space-between', flex: 3}}>
        <View style={{justifyContent: 'flex-start', alignItems: 'flex-start'}}>
          <Text style={{color: 'black', fontSize: 16, fontWeight: 'bold'}}>
            {item.project_name}
          </Text>
          <Text style={{fontSize: 12, color: '#b3b3b3'}}>
            {item.category_name}
          </Text>
        </View>
        <View style={{marginTop: 10, justifyContent: 'flex-end'}}>
          {item.project_type === 'Investment' ||
          item.project_type === 'Investment/Sale' ? (
            <Text style={{fontSize: 12, color: '#b3b3b3'}}>
              ROI : {item.roi}%
            </Text>
          ) : null}
          {item.project_type === 'Investment' ||
          item.project_type === 'Investment/Sale' ? (
            <Text style={{fontSize: 12, color: '#b3b3b3'}}>
              ROR : {item.ror}%
            </Text>
          ) : null}
        </View>
      </View>
      {item.project_type === 'Sale' ||
      item.project_type === 'Investment/Sale' ? (
        <View
          style={{
            position: 'absolute',
            top: 0,
            justifyContent: 'center',
            width: '100%',
            alignItems: 'center',
          }}>
          <View style={styles.cutDiamond}>
            <View style={styles.cutDiamondTop}>
              <Text style={{color: 'white', fontSize: 14, alignSelf: 'center'}}>
                Sale
              </Text>
              {/* <Text style={{ color: "white", fontSize: 14 ,alignSelf:"center"}}>{item.project_type}</Text> */}
            </View>
            <View style={styles.cutDiamondBottom} />
          </View>
          {/* <View style={{backgroundColor:colors.white,padding:2,palignSelf:"center",alignItems:"center",justifyContent:"center"}}>
          <Text style={{ color: "red", fontSize: 14 }}>{item.project_type}</Text>
          </View> */}
        </View>
      ) : null}
      <View
        style={{
          alignItems: 'flex-end',
          marginRight: 5,
          justifyContent: 'flex-end',
          flex: 2,
        }}>
        <View
          style={{
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'row',
            marginRight: 10,
          }}>
          {/* <Ionicons name="caret-up-outline" size={10} color="green" /> */}
          {item.project_type === 'Investment' ||
          item.project_type === 'Investment/Sale' ? (
            <Text style={{color: 'green', fontSize: 12}}>
              {tot_invest_perc}%
            </Text>
          ) : null}
        </View>
        <View style={{marginTop: 10, justifyContent: 'flex-end'}}>
          {item.project_type === 'Investment' ||
          item.project_type === 'Investment/Sale' ? (
            <Text style={{color: 'black', fontSize: 12}}>
              Capital : ₹{item.capital_amount}
            </Text>
          ) : null}
          {item.project_type === 'Investment' ||
          item.project_type === 'Investment/Sale' ? (
            <Text style={{color: 'black', fontSize: 12}}>
              Min. Invest : ₹{item.min_investment_range}
            </Text>
          ) : null}
          {item.project_type === 'Sale' ||
          item.project_type === 'Investment/Sale' ? (
            <Text style={{color: 'black', fontSize: 12}}>
              Cost : {item?.base_sale_value}{' '}
            </Text>
          ) : null}
          {item.project_type === 'Sale' ||
          item.project_type === 'Investment/Sale' ? (
            <Text style={{color: 'black', fontSize: 12}}>
              Leads : {data?.tot_leads}{' '}
            </Text>
          ) : null}
        </View>
      </View>
      <View
        style={{
          backgroundColor: 'red',
          height: 20,
          width: 50,
          position: 'absolute',
          zIndex: 9999,
          right: 20,
        }}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  cutDiamond: {
    width: 16, //20
    height: 20, //30
  },
  cutDiamondTop: {
    width: 20 * 2, //30
    height: 16, //20
    backgroundColor: colors.red,
  },
  cutDiamondBottom: {
    width: 0,
    height: 0,
    borderTopWidth: 16, //20
    borderTopColor: 'red',
    borderLeftColor: 'transparent',
    borderLeftWidth: 20, //30
    borderRightColor: 'transparent',
    borderRightWidth: 20, //30
    borderBottomColor: 'transparent',
    borderBottomWidth: 0,
  },
});
