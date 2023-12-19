import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Share,
  Linking,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../Components/TabBar';
import {useUserInfo} from '../contexts/userInfo';
import TextBox from '../Components/textBox';
import ConfirmationDialog from '../Components/confirmationDialog';
import {colors, fontSizes, SCREEN_WIDTH, spacing} from '../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';

export default function AboutUs(props) {
  const {logout, user} = useUserInfo();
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
  function onProjectsPress() {
    props.navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: 'Projects'})],
      }),
    );
  }

  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View style={{flex: 1, alignItems: 'center', width: '100%'}}>
          <LinearGradient
            start={{x: 0, y: 1}}
            end={{x: 1, y: 0}}
            colors={['#96939e', '#2b263e']}
            style={{
              width: SCREEN_WIDTH - spacing(15),
              justifyContent: 'center',
              alignItems: 'center',
              padding: spacing(10),
              margin: spacing(10),
              marginTop: spacing(20),
              borderRadius: spacing(20),
            }}>
            <Image
              style={{
                width: SCREEN_WIDTH - spacing(20),
                height: ((SCREEN_WIDTH - spacing(20))/363)*84,
                // resizeMode:'contain',
                alignSelf: 'center',
              }}
              source={require('../assets/about/ideas.png')}
            />
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                margin: spacing(10),
              }}>
              <Text
                style={{
                  fontSize: fontSizes.h5,
                  color: colors.primary,
                  alignSelf: 'flex-start',
                  paddingBottom: spacing(10),
                }}>
                Creative Concepts
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body1,
                  color: colors.white,
                  alignSelf: 'flex-start',
                }}>
                "Trao investor's grid" will support to increase the value of
                your innovative ideas. You can sell your business ideas here.
                Our trao investor's grid will always search for innovative
                themes to convert into a business model. Why late start your
                creation immediately and sell them on trao investor.
              </Text>
            </View>
          </LinearGradient>
          <LinearGradient
            start={{x: 0, y: 1}}
            end={{x: 1, y: 0}}
            colors={['#96939e', '#2b263e']}
            style={{
              width: SCREEN_WIDTH - spacing(15),
              justifyContent: 'center',
              alignItems: 'center',
              padding: spacing(10),
              margin: spacing(10),
              marginTop: spacing(20),
              borderRadius: spacing(20),
            }}>
            <Image
              style={{
                width: SCREEN_WIDTH - spacing(20),
                height: ((SCREEN_WIDTH - spacing(20))/363)*84,
                // resizeMode:'contain',
                alignSelf: 'center',
              }}
              source={require('../assets/about/investor.png')}
            />
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                margin: spacing(10),
              }}>
              <Text
                style={{
                  fontSize: fontSizes.h5,
                  color: colors.primary,
                  alignSelf: 'flex-start',
                  paddingBottom: spacing(10),
                }}>
                For Investors
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body1,
                  color: colors.white,
                  alignSelf: 'center',
                }}>
                "Trao investor's grid" collects beautiful and innovative
                concepts as well as shaped business models. If you are looking
                for the best business models, Trao investor's platform provides
                all types of business concepts from various creators. Here you
                can choose your interested category. In that category, you can
                find projects with options to buy and invest.
              </Text>
            </View>
          </LinearGradient>
          <LinearGradient
            start={{x: 0, y: 1}}
            end={{x: 1, y: 0}}
            colors={['#96939e', '#2b263e']}
            style={{
              width: SCREEN_WIDTH - spacing(15),
              justifyContent: 'center',
              alignItems: 'center',
              padding: spacing(10),
              margin: spacing(10),
              marginTop: spacing(20),
              borderRadius: spacing(20),
            }}>
            <Image
              style={{
                width: SCREEN_WIDTH - spacing(20),
                height: ((SCREEN_WIDTH - spacing(20))/363)*84,
                // resizeMode:'contain',
                alignSelf: 'center',
              }}
              source={require('../assets/about/leads.png')}
            />
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                margin: spacing(10),
              }}>
              <Text
                style={{
                  fontSize: fontSizes.h5,
                  color: colors.primary,
                  alignSelf: 'flex-start',
                  paddingBottom: spacing(10),
                }}>
                Lead Generation
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body1,
                  color: colors.white,
                  alignSelf: 'center',
                }}>
                "Trao investor's grid" providing provides innovative feature for
                Realtors. With this feature you can get genuine leads for
                selling apartments, Plots, villas, and lands. Now you can
                publish projects in trao investor.
              </Text>
            </View>
          </LinearGradient>
        </View>
      </ScrollView>

      {/* <View
        style={{
          width:'100%',
          height: 50,
          borderTopColor: '#ddd',
          borderTopWidth: 1,
        }}>
        <TabBar
          screen="profile"
          onHomePress={onHomePress}
          onWalletPress={onWalletPress}
          onSaveEarnPress={onSaveEarnPress}
          onProjectsPress={onProjectsPress}
        />
      </View> */}
    </View>
  );
}
