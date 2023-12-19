import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Linking,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {NavigationActions, StackActions} from 'react-navigation';
import TabBar from '../../Components/TabBar';
import TextBox from '../../Components/textBox';
import {colors, spacing, fontSizes} from '../../constants/appStyles';

export default function PostProject(props) {
  function onPressStart() {
    props.navigation.navigate('MyProjects');
  }
  return (
    <View style={{flex: 1, width: '100%', backgroundColor: colors.background}}>
      <ScrollView style={{flex: 1, width: '100%'}}>
        <View
          style={{
            flex: 2,
            width: '100%',
            backgroundColor: '#FFD700',
            paddingHorizontal: '5%',
            paddingVertical: '1%',
          }}>
          <View
            style={{
              flexDirection: 'row',
              flex: 1,
              justifyContent: 'flex-start',
            }}>
            <Text
              style={{
                fontSize: fontSizes.h4,
                fontWeight: 'bold',
                color: 'white',
                alignSelf: 'flex-end',
                paddingLeft: spacing(10),
                textShadowColor: 'black',
                textShadowRadius: spacing(10),
              }}>
              Sell a
            </Text>
            <Text
              style={{
                fontSize: fontSizes.h1,
                fontWeight: 'bold',
                color: 'white',
                alignSelf: 'flex-end',
                textShadowColor: 'black',
                textShadowRadius: spacing(10),
                paddingLeft: spacing(10),
              }}>
              PROJECT
            </Text>
            <Text
              style={{
                fontSize: fontSizes.h4,
                fontWeight: 'bold',
                color: 'white',
                alignSelf: 'flex-end',
                textShadowColor: 'black',
                textShadowRadius: spacing(10),
                paddingLeft: spacing(10),
              }}>
              here
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              justifyContent: 'flex-end',
              paddingRight: spacing(50),
            }}>
            <Text
              style={{
                fontSize: fontSizes.h4,
                fontWeight: 'bold',
                color: 'white',
                alignSelf: 'flex-end',
                paddingLeft: spacing(10),
                textShadowColor: 'black',
                textShadowRadius: spacing(10),
              }}>
              on
            </Text>
            <Text
              style={{
                fontSize: fontSizes.h1,
                fontWeight: 'bold',
                color: 'white',
                alignSelf: 'flex-end',
                textShadowColor: 'black',
                textShadowRadius: spacing(10),
                paddingLeft: spacing(8),
              }}>
              TRIG
            </Text>
          </View>
        </View>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            flex: 12,
            // width: '100%',
            // backgroundColor: 'white',
            padding: '3%',
            margin: spacing(10),
            borderRadius: spacing(30),
          }}>
          <View>
            <Text
              style={{
                fontSize: fontSizes.body3,
                //   fontWeight: 'bold',
                color: colors.white,
                alignSelf: 'flex-start',
                // paddingLeft: 10,
                //   textShadowColor: 'black',
                //   textShadowRadius: 10,
              }}>
              Every human has their creative thinking to live in the society.
              And they can have a thinking methodology for innovative ideas. But
              only some know how to make their ideas into Business. We are
              looking for people who can make their ideas to the Business. So,
              this is time to reveal the creativity hidden in you and create
              meaningful and innovative concepts. Promote on various media to
              expose your thought. Make the website and app to that concept.
              Finally, posting on the TRIG app gets you to relax. Further, our
              team will take care of selling your idea. We can raise capital for
              your project to run from your mind to market. Our users can send
              the request to liked project. Through that lead, you can make that
              as sale.
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <View
              style={{flexDirection: 'column', width: '50%', paddingRight: 5}}>
              <Text
                style={{
                  fontSize: fontSizes.body1,
                  color: colors.primary,
                  fontWeight: 'bold',
                  alignSelf: 'flex-start',
                  marginTop: spacing(6),
                }}>
                Make it as..
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body3,
                  color: colors.white,
                  alignSelf: 'flex-start',
                }}>
                All you have to do is add your creativity and make a project
                that will make you feel new and exciting.
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body1,
                  color: colors.primary,
                  fontWeight: 'bold',
                  alignSelf: 'flex-start',
                  marginTop: spacing(6),
                }}>
                Prepare Idea ...
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body3,
                  color: colors.white,
                  alignSelf: 'flex-start',
                }}>
                The project thus prepared is to turn the idea into action. That
                means making it like a website or a mobile app.
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body1,
                  color: colors.primary,
                  fontWeight: 'bold',
                  alignSelf: 'flex-start',
                  marginTop: spacing(6),
                }}>
                Promotion...
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body3,
                  color: colors.white,
                  alignSelf: 'flex-start',
                }}>
                Promote your idea smartly on web and mobile. Use all platforms
                like Facebook, YouTube, Google for that (We can help. Contact on
                www.varini.in.)
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body1,
                  color: colors.primary,
                  fontWeight: 'bold',
                  alignSelf: 'flex-start',
                  marginTop: spacing(6),
                }}>
                Sell or try for capital
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body3,
                  color: colors.white,
                  alignSelf: 'flex-start',
                }}>
                And the prime number. Now you try to sell your project back up
                or bring investment. Upload project.
              </Text>
            </View>
            <View
              style={{flexDirection: 'column', width: '50%', paddingLeft: 5}}>
              <Text
                style={{
                  fontSize: fontSizes.body1,
                  color: colors.primary,
                  fontWeight: 'bold',
                  alignSelf: 'flex-start',
                  marginTop: spacing(6),
                }}>
                What we can do!
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body3,
                  color: colors.white,
                  alignSelf: 'flex-start',
                }}>
                After the project is successfully uploaded to the TRIG app, our
                team will review the project for estimation purposes.
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body3,
                  color: colors.white,
                  alignSelf: 'flex-start',
                  marginTop: spacing(6),
                }}>
                After completion of the project review, our financial and
                marketing analysis team will estimate the strength of the
                project. then they will fix the capital required for the project
                as well as the selling price of the project.
              </Text>
              <Text
                style={{
                  fontSize: fontSizes.body3,
                  color: colors.white,
                  alignSelf: 'flex-start',
                  marginTop: spacing(6),
                }}>
                When completed the estimation of the project is, that estimate
                will be sent for your approval. When you approve the conditions,
                the project will be published in the investor's marketplace.
              </Text>
            </View>
          </View>
          <View>
            <Text
              style={{
                fontSize: fontSizes.body1,
                color: colors.primary,
                fontWeight: 'bold',
                alignSelf: 'flex-start',
                marginTop: spacing(6),
              }}>
              Real estate
            </Text>
            <Text
              style={{
                fontSize: fontSizes.body3,
                color: colors.white,
                alignSelf: 'flex-start',
              }}>
              business Through TRIG or traoinvestor.com, you can easily sell
              your flats or plots. For this, you must publish your property on
              www.throwinvestor.com or in the TRIG app.
            </Text>
          </View>
        </LinearGradient>
      </ScrollView>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.background,
          padding: spacing(10),
        }}>
        <TouchableOpacity onPress={() => onPressStart()}>
          <LinearGradient
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            colors={['#96939e', '#2b263e']}
            style={{
              // width: '50%',
              // backgroundColor: '#FFD700',
              padding: spacing(10),
              borderRadius: spacing(30),
              paddingHorizontal: spacing(40),
            }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: colors.white,
                alignSelf: 'center',
              }}>
              Start Now
            </Text>
          </LinearGradient>
        </TouchableOpacity>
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
