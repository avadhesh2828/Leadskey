import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {colors, spacing} from '../../constants/appStyles';
import Loader from '../../Components/loader';
import {getYoutubeVideoList} from '../../api/auth';
import YoutubePlayer from 'react-native-youtube-iframe';
import {HeaderBackButton} from 'react-navigation-stack';
import {TouchableOpacity} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function Help(props) {
  const [videoList, setVideoList] = useState([]);
  const [isLoading, setLoading] = useState([]);

  useEffect(() => {
    console.log('Youtube Video ', 'mn');
    setLoading(true);
    getYoutubeVideoList('mn')
      .then(data => {
        if (data?.status) {
          setVideoList(data?.responseData);
          setLoading(false);
          // setFatherName(data.responseData.father_name);
          // setEmail(data.responseData.email);
          // setAddress(data.responseData.address);
          console.log('Youtube Video of user ', data);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Youtube Video finally bllock');
        setLoading(false);
      });
  }, []);

  const renderVideoItem = ({item, index}) => {
    return (
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          // marginVertical: spacing(3),
        }}
        key={index}>
        <YoutubePlayer
          height={spacing(220)}
          width="80%"
          videoId={item?.youtube_link?.split('v=')[1]?.substring(0, 11)}
          webViewStyle={{borderRadius: 20}}
          // play={currentId}
          // onChangeState={() => {
          //   setCurrentId(item?.youtube_link.split('v=')[1].substring(0, 11));
          //   // setVisible(true);
          // }}
        />
      </View>
    );
  };

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <View
        style={{
          flexDirection: 'row',
          width: '100%',

          zIndex: 99999,

          backgroundColor: colors.background,
          // height: spacing(30),
          elevation: 15,
          borderBottomColor: colors.background3,
          borderBottomWidth: 2,
          // top: spacing(20),
          padding: spacing(8),
          marginBottom: spacing(20),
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
          {'Help'}
        </Text>
      </View>
      {isLoading ? (
        <Loader large />
      ) : (
        <FlatList
          data={videoList}
          keyExtractor={(item, index) => index}
          renderItem={(item, index) => renderVideoItem(item, index)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});
