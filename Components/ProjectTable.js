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
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from './textBox';
import {useUserInfo} from '../contexts/userInfo';
import {getPopularProjects} from '../api/auth';
import Loader from './loader';
import {colors} from '../constants/appStyles';
import ProjectTableElement from './ProjectTableElement';

export default function ProjectTable(props) {
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  const getData = () => {
    setLoading(true);
    getPopularProjects(phone, mpin)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setData([...data.responseData].reverse());
          console.log('Projects Data in popular projects ', data);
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

  useEffect(() => {
    getData();
  }, []);

  function onItemPress(item) {
    // console.log("props in projecttTable",props);
    props.navigation.navigate('ProjectDetails', {item});
  }

  return (
    <View
      style={{
        flex: 1,
        width: '90%',
        borderRadius: 20,
        backgroundColor:colors.purple,
        marginHorizontal: 10,
        marginVertical: 5,
        elevation: 20,
        padding:10,

      }}>
      {isLoading ? (
        <View style={{justifyContent: 'center', alignItems: 'center',height:300,backgroundColor:colors.purple}}>
          <Loader large />
        </View>
      ) : data.length ? (
        <View
          style={{
            // borderRadius: 10,
            // backgroundColor: colors.white,
            // marginHorizontal: 10,
            // marginVertical: 5,
            // elevation: 5,
          }}>
          {data.map((item, index) => (
            <TouchableOpacity
              style={{
                // borderTopWidth: index == 0 ? 0 : 1,
                borderColor: colors.lightGray,
                borderBottomWidth: data.length === index + 1 ? 0 : 1,
              }}
              onPress={() => onItemPress(item)}>
              <ProjectTableElement item={item} />
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            borderRadius: 5,
            backgroundColor: colors.white,
            marginHorizontal: 10,
            marginVertical: 5,
            // width: "auto",
            padding: 10,
            alignItems: 'center',
            // elevation: 2,
            justifyContent: 'center',
          }}>
          <TextBox style={{fontSize: 16}}>Data not available</TextBox>
        </View>
      )}
    </View>
    // <View>

    //   <TouchableWithoutFeedback onPress={props.onPress}>
    //     <View
    //       style={{
    //         flexDirection: "row",
    //         borderRadius: 5,
    //         backgroundColor:colors.white,
    //         marginHorizontal: 10,
    //         marginVertical: 5,
    //         width: "auto",
    //         padding: 10,
    //         alignItems: "center",
    //         elevation: 2,
    //       }}
    //     >
    //       <View
    //         style={{
    //           borderRadius: 50,
    //           height: 40,
    //           width: 40,
    //           overflow: "hidden",
    //           elevation: 5,
    //           justifyContent: "center",
    //           alignItems: "center",
    //           marginRight: 20,
    //         }}
    //       >
    //         {/* <Image
    //           style={{ width: 40, height: 40, resizeMode: "cover" }}
    //           source={require("../assets/facebook.png")}
    //         /> */}
    //       </View>
    //       <View style={{ width: "65%" }}>
    //         <TextBox style={{ fontSize: 14, fontWeight: "bold" }}>
    //           Facebook Project
    //         </TextBox>
    //         <TextBox style={{ fontSize: 10, color: "#b3b3b3" }}>Invested 12%</TextBox>
    //       </View>
    //       <View style={{ alignItems: "center" }}>
    //         <View style={{ flexDirection: "row", alignItems: "center" }}>
    //           <Ionicons name="caret-up-outline" size={10} color="green" />
    //           <TextBox style={{ color: "green", fontSize: 10 }}>13%</TextBox>
    //         </View>
    //       </View>
    //     </View>
    //   </TouchableWithoutFeedback>

    //   <TouchableWithoutFeedback onPress={props.onPress}>
    //     <View
    //       style={{
    //         flexDirection: "row",
    //         borderRadius: 5,
    //         backgroundColor:colors.white,
    //         marginHorizontal: 10,
    //         marginVertical: 5,
    //         width: "auto",
    //         padding: 10,
    //         alignItems: "center",
    //         elevation: 2,
    //       }}
    //     >
    //       <View
    //         style={{
    //           borderRadius: 50,
    //           height: 40,
    //           width: 40,
    //           overflow: "hidden",
    //           elevation: 5,
    //           justifyContent: "center",
    //           alignItems: "center",
    //           marginRight: 20,
    //         }}
    //       >
    //         {/* <Image
    //           style={{ width: 40, height: 40, resizeMode: "cover" }}
    //           source={require("../assets/google.png")}
    //         /> */}
    //       </View>
    //       <View style={{ width: "65%" }}>
    //         <TextBox style={{ fontSize: 14, fontWeight: "bold" }}>
    //           Google Project
    //         </TextBox>
    //         <TextBox style={{ fontSize: 10, color: "#b3b3b3" }}>Invested 12%</TextBox>
    //       </View>
    //       <View style={{ alignItems: "center" }}>
    //         <View style={{ flexDirection: "row", alignItems: "center" }}>
    //           <Ionicons name="caret-up-outline" size={10} color="green" />
    //           <TextBox style={{ color: "green", fontSize: 10 }}>13%</TextBox>
    //         </View>
    //       </View>
    //     </View>
    //   </TouchableWithoutFeedback>
    //   <TouchableWithoutFeedback onPress={props.onPress}>
    //     <View
    //       style={{
    //         flexDirection: "row",
    //         borderRadius: 5,
    //         backgroundColor:colors.white,
    //         marginHorizontal: 10,
    //         marginVertical: 5,
    //         width: "auto",
    //         padding: 10,
    //         alignItems: "center",
    //         elevation: 2,
    //       }}
    //     >
    //       <View
    //         style={{
    //           borderRadius: 50,
    //           height: 40,
    //           width: 40,
    //           overflow: "hidden",
    //           elevation: 5,
    //           justifyContent: "center",
    //           alignItems: "center",
    //           marginRight: 20,
    //         }}
    //       >
    //         {/* <Image
    //           style={{ width: 40, height: 40, resizeMode: "cover" }}
    //           source={require("../assets/amazon.png")}
    //         /> */}
    //       </View>
    //       <View style={{ width: "65%" }}>
    //         <TextBox style={{ fontSize: 14, fontWeight: "bold" }}>
    //           Amazon Project
    //         </TextBox>
    //         <TextBox style={{ fontSize: 10, color: "#b3b3b3" }}>Invested 12%</TextBox>
    //       </View>
    //       <View style={{ alignItems: "center" }}>
    //         <View style={{ flexDirection: "row", alignItems: "center" }}>
    //           <Ionicons name="caret-up-outline" size={10} color="green" />
    //           <TextBox style={{ color: "green", fontSize: 10 }}>13%</TextBox>
    //         </View>
    //       </View>
    //     </View>
    //   </TouchableWithoutFeedback>
    //   <View
    //     style={{
    //       flexDirection: "row",
    //       borderRadius: 5,
    //       backgroundColor:colors.white,
    //       marginHorizontal: 10,
    //       marginVertical: 5,
    //       width: "auto",
    //       padding: 10,
    //       alignItems: "center",
    //       elevation: 2,
    //     }}
    //   >
    //     <View
    //       style={{
    //         borderRadius: 50,
    //         height: 40,
    //         width: 40,
    //         overflow: "hidden",
    //         elevation: 5,
    //         justifyContent: "center",
    //         alignItems: "center",
    //         marginRight: 20,
    //       }}
    //     >
    //       {/* <Image
    //         style={{ width: 40, height: 40, resizeMode: "cover" }}
    //         source={require("../assets/apple.png")}
    //       /> */}
    //     </View>
    //     <View style={{ width: "65%" }}>
    //       <TextBox style={{ fontSize: 14, fontWeight: "bold" }}>
    //         Apple Project
    //       </TextBox>
    //       <TextBox style={{ fontSize: 10, color: "#b3b3b3" }}>Invested 12%</TextBox>
    //     </View>
    //     <View style={{ alignItems: "center" }}>
    //       <View style={{ flexDirection: "row", alignItems: "center" }}>
    //         <Ionicons name="caret-up-outline" size={10} color="green" />
    //         <TextBox style={{ color: "green", fontSize: 10 }}>13%</TextBox>
    //       </View>
    //     </View>
    //   </View>
    //   <View
    //     style={{
    //       flexDirection: "row",
    //       borderRadius: 5,
    //       backgroundColor:colors.white,
    //       marginHorizontal: 10,
    //       marginVertical: 5,
    //       width: "auto",
    //       padding: 10,
    //       alignItems: "center",
    //       elevation: 2,
    //     }}
    //   >
    //     <View
    //       style={{
    //         borderRadius: 50,
    //         height: 40,
    //         width: 40,
    //         overflow: "hidden",
    //         elevation: 5,
    //         justifyContent: "center",
    //         alignItems: "center",
    //         marginRight: 20,
    //       }}
    //     >
    //       {/* <Image
    //         style={{ width: 40, height: 40, resizeMode: "cover" }}
    //         source={require("../assets/tesla.png")}
    //       /> */}
    //     </View>
    //     <View style={{ width: "65%" }}>
    //       <TextBox style={{ fontSize: 14, fontWeight: "bold" }}>
    //         Tesla Project
    //       </TextBox>
    //       <TextBox style={{ fontSize: 10, color: "#b3b3b3" }}>Invested 12%</TextBox>
    //     </View>
    //     <View style={{ alignItems: "center" }}>
    //       <View style={{ flexDirection: "row", alignItems: "center" }}>
    //         <Ionicons name="caret-up-outline" size={10} color="green" />
    //         <TextBox style={{ color: "green", fontSize: 10 }}>13%</TextBox>
    //       </View>
    //     </View>
    //   </View>
    // </View>
  );
}

const styles = StyleSheet.create({
  cutDiamond: {
    width: 20,
    height: 30,
  },
  cutDiamondTop: {
    width: 30 * 2,
    height: 20,
    backgroundColor:colors.red,
  },
  cutDiamondBottom: {
    width: 0,
    height: 0,
    borderTopWidth: 20,
    borderTopColor: 'red',
    borderLeftColor: 'transparent',
    borderLeftWidth: 30,
    borderRightColor: 'transparent',
    borderRightWidth: 30,
    borderBottomColor: 'transparent',
    borderBottomWidth: 0,
  },
});
