import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from 'react-native';
import {
  getAllRealEstateProductsList,
  myCallbackRequests,
  myOrgainLeadsRequests,
  myRealestateProjects,
  productShowcaseShareEarn,
} from '../../../api/auth';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../../Components/TabBar';
import TextBox from '../../../Components/textBox';
import {useUserInfo} from '../../../contexts/userInfo';
import {colors, SCREEN_HEIGHT} from '../../../constants/appStyles';
import Loader from '../../../Components/loader';
import MyProductsItem from './MyProductsItem';
import {getProductsDetails} from '../../../api/products';

export default function MyProducts(props) {
  // console.log('Real Estate Progects');
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [noData, setNoData] = useState(true);
  const [showCallback, setShowCallback] = useState(false);
  console.log('props.navigation', props.navigation);
  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoading(true);
    productShowcaseShareEarn({
      mobile: phone,
      mpin: mpin,
    })
      .then(data => {
        console.log('getRealestateProjectsShareEarn', data);
        if (data?.data?.status) {
          // let Projects = data?.responseData?.Projects || [];
          // let reProjects = data?.responseData?.Real_Estate_Project || [];
          let fillterData = data?.data?.responseData?.products?.filter(
            item => item?.share_budget > 0,
          );
          setData(fillterData);
          console.log('myRealestateProjects', data);
          // setFilterList([...Projects, ...reProjects]);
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
  function onItemPress(item) {
    props.navigation.navigate('RealEstateDetail', {item});
  }

  function onHomePress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Home'})],
      }),
    );
  }
  function onWalletPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Wallet'})],
      }),
    );
  }
  function onSaveEarnPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'SaveEarn'})],
      }),
    );
  }
  function onProjectsPress() {}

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
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                flex: 1,
                height: SCREEN_HEIGHT - 200,
              }}>
              <Loader large />
            </View>
          ) : data?.length ? (
            <View style={{flex: 1, flexDirection: 'column'}}>
              {data.map((item, index) => (
                <MyProductsItem
                  onPress={() => onItemPress(item)}
                  item={item}
                  isShare={true}
                  navigation={props.navigation}
                  phone={phone}
                  mpin={mpin}
                />
              ))}
            </View>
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
                Data not available
              </TextBox>
            </View>
          )}
        </View>
        <View style={{height: 70}}></View>
      </ScrollView>

      {/* <View
        style={{
          width: '100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="projects"
          onHomePress={onHomePress}
          onWalletPress={onWalletPress}
          onSaveEarnPress={onSaveEarnPress}
          onProfilePress={onProjectsPress}
        />
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});
