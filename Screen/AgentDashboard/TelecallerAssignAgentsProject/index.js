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

import {
  getAllAuthTelecallerProfiles,
  getAllTelecallerProfiles,
} from '../../../api/auth';
import TelecallerAssignItem from './TelecallerAssignItem';
import Loader from '../../../Components/loader';
import GlobleStyles from '../../../Styles/GlobleStyles';

export default function TelecallerAssignAgentsProject(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const item = props?.navigation?.state?.params?.item;
  const project_id = item?.id;
  const project_type = 're';

  // console.log(
  //   'TelecallerAssignProject item is ',
  //   item,
  //   project_id,
  //   project_type,
  // );
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoading(true);
    getAllAuthTelecallerProfiles(phone, mpin, project_id, project_type)
      .then(data => {
        if (data.status) {
          setData(data.responseData?.teleprofiles);
          console.log(
            'getAllTelecallerProfiles',
            data.responseData?.teleprofiles,
          );
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View style={{height: 10}}></View>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            // marginHorizontal: 20,
          }}>
          {isLoading ? (
            <View style={GlobleStyles.loaderScreen}>
              <Loader large />
            </View>
          ) : data.length ? (
            data.map((item, index) => (
              <View>
                <TelecallerAssignItem
                  onPress={() => onItemPress(item)}
                  item={{
                    ...item,
                    project_id: project_id,
                    project_type: project_type,
                  }}
                  refreshListCallback={() => getData()}
                  navigation={props.navigation}
                />
              </View>
            ))
          ) : (
            <View style={GlobleStyles.NoDataScreen}>
              <TextBox style={{fontSize: 16, color: colors.white}}>
                No Telecaller available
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
    fontSize: spacing(25),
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
