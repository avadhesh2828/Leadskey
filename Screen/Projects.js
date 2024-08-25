import React, {useEffect, useState} from 'react';
import {StyleSheet, View, TouchableOpacity, ScrollView} from 'react-native';
import {projectsList, getPopularProjects} from '../api/auth';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../Components/TabBar';
import TextBox from '../Components/textBox';
import {useUserInfo} from '../contexts/userInfo';
import {colors, SCREEN_HEIGHT} from '../constants/appStyles';
import Loader from '../Components/loader';
import ProjectComponent from '../Components/ProjectComponent';
import ProjectComponent2 from '../Components/ProjectComponent2';
import SearchInput from '../Components/SearchInput';
import GlobleStyles from '../Styles/GlobleStyles';

export default function Projects(props) {
  const {user} = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [search, setSearch] = useState('');
  const [noData, setNoData] = useState(true);
  const [filterList, setFilterList] = useState([]);
  const [isPopularLoading, setPopularLoading] = useState(true);
  const [dataPopular, setDataPopular] = useState([]);
  const [iDs, setIDs] = useState([]);
  const getData = () => {
    setLoading(true);
    projectsList(phone, mpin)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setData(data.responseData);
          console.log('Projects Data  ', data);
          setFilterList(data.responseData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getPopularData = () => {
    setPopularLoading(true);
    getPopularProjects(phone, mpin)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setDataPopular(data.responseData);
          console.log('Popular Projects Data  ', data);
          const ids = data.responseData.map(item => item.id);
          setIDs(ids);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setPopularLoading(false);
      });
  };

  const removePopular = () => {
    setData2('');
    dataPopular.map((item, index) =>
      data.map((item2, index2) =>
        item.id !== item2.id ? setData2([...data2, {item}]) : null,
      ),
    );
    setFilterList(data2);
  };

  const searchData = e => {
    // setLoading(true);
    let text = e.toLowerCase();
    // let trucks = data
    setFilterList(data);
    let filteredName = data.filter(item => {
      return item.project_name.toLowerCase().match(text);
    });
    if (!text || text === '') {
      setFilterList(data);
    } else if (!Array.isArray(filteredName) && !filteredName.length) {
      // set no data flag to true so as to render flatlist conditionally
      setNoData(true);
    } else if (Array.isArray(filteredName)) {
      setNoData(false);
      setFilterList(filteredName);
    }
  };

  useEffect(() => {
    getData();
    getPopularData();
    setSearch('');
  }, []);

  //   useEffect(()=>{
  //     if(isLoading === false && isPopularLoading ===false)
  // removePopular();
  //   },[])

  useEffect(() => {
    searchData(search);
  }, [search]);

  function onItemPress(item) {
    props.navigation.navigate('ProjectDetails', {item});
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
        actions: [NavigationActions.navigate({routeName: 'AddProducts'})],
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

  function onPressAdd() {
    props.navigation.navigate({routeName: 'PostProject'});
  }

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <SearchInput value={search} onChangeText={text => setSearch(text)} />
        {isPopularLoading == false && dataPopular.length
          ? dataPopular.map((item, index) => (
              <TouchableOpacity onPress={() => onItemPress(item)}>
                <ProjectComponent item={item} />
              </TouchableOpacity>
            ))
          : null}
        <View style={{height: 10}}></View>
        {/* <View
          style={{
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 20,
            marginTop: 20,
          }}
        >
          <View
            style={{
              margin: 10,
              justifyContent: "center",
              alignItems: "center",
              overflow: "hidden",
              width: 40,
              height: 40,
              borderRadius: 5,
            }}
          >
            <Image
              style={{ width: 40, height: 40, resizeMode: "cover" }}
              source={{
                // uri: "https://www.facebook.com/images/fb_icon_325x325.png",
              }}
            />
          </View>
          <View>
            <Text style={{ fontSize: 12, color: "#999" }}>
              Current Project Price
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                style={{ fontSize: 16, fontWeight: "bold", paddingRight: 5 }}
              >
                ₹ 11,77,119.91
              </Text>
              <Ionicons name="caret-up-outline" size={12} color="green" />
              <Text style={{ color: "green", fontSize: 12 }}>77.71%</Text>
            </View>
          </View>
        </View> */}
        {console.log('data in map', data)}
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            marginHorizontal: 20,
          }}>
          {isLoading && isPopularLoading ? (
            <View style={GlobleStyles.loaderScreen}>
              <Loader large />
            </View>
          ) : filterList.length ? (
            filterList.map((item, index) =>
              iDs.includes(item.id) ? null : (
                <TouchableOpacity onPress={() => onItemPress(item)}>
                  <ProjectComponent2 item={item} />
                </TouchableOpacity>
              ),
            )
          ) : (
            <View style={GlobleStyles.NoDataScreen}>
              <TextBox style={{fontSize: 16, color: colors.white}}>
                Project not available
              </TextBox>
            </View>
          )}
        </View>
        <View style={{height: 70}}></View>
      </ScrollView>

      {/* <LinearGradient
      start={{x: 0, y: 0}}
      end={{x: 0, y: 1}}
      colors={['#96939e', '#2b263e']}
        style={{
          marginBottom:spacing(20),
          // backgroundColor: colors.primary,
          borderRadius:spacing(30),
          position: 'absolute',
          bottom:spacing(75),
          right:spacing(10),
          elevation: 2,
          padding:spacing(15),
          paddingVertical: spacing(10),
        }}>
        <TouchableOpacity
        onPress={() => onPressAdd()}>
        <View
          style={{
            // width: '45%',
            // height: 50,
            // borderColor: '#ddd',
            // borderWidth: 2,
            justifyContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
            flexDirection: 'row',
          }}>
          <Ionicons name="add" size={spacing(24)} color="white" />
          <TextBox style={{fontSize: fontSize(16), fontWeight: '600', color: 'white'}}>
            {' '}
            Post a Project
          </TextBox>
        </View>
      </TouchableOpacity>
      </LinearGradient> */}
      <View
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
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});
