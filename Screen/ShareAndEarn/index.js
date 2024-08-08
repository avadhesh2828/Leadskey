import React, {useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  colors,
  fontSize,
  SCREEN_WIDTH,
  spacing,
} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MyProjectElement from '../PostProject/MyProjectElement';
import {useUserInfo} from '../../contexts/userInfo';
import TextBox from '../../Components/textBox';
import LinearGradient from 'react-native-linear-gradient';
import ConfirmationDialog from '../../Components/confirmationDialog';
import LeadsItem from './LeadsItem';
import Loader from '../../Components/loader';
import GlobleStyles from '../../Styles/GlobleStyles';
import Header from '../../Components/Header';
import MyProperties from './MyProperties';
import MyProducts from './MyProducts';
import MyServices from './MyServices';
import onPressTabNavigation from '../../util/navigation';
import {HeaderTab} from '../ShareAndEarnUser';

export default function ShareAndEarn(props) {
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const inv_id = user?.inv_id;
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(1);
  const [data, setData] = useState([
    {
      id: 36,
      project_name: 'FJ online',
      company_name: 'Ras Info Systems',
      estd_year: '02-06-1973',
      website: null,
      ios_link: null,
      android_link: null,
      youtube_link: null,
      facebook_link: null,
      twitter_link: null,
      linkedin_link: null,
      google_business_page: null,
      project_description: null,
      pp_presentation: 'Call Back to shankar rao on 8331878987',
      project_logo: '1656141220_ktm-200-duke - Copy.jpg',
      category_name: 'Food Delivery',
      status: 1,
    },
    {
      id: 36,
      project_name: 'CJ Project',
      company_name: 'Ras Info Systems',
      estd_year: '02-06-1973',
      website: null,
      ios_link: null,
      android_link: null,
      youtube_link: null,
      facebook_link: null,
      twitter_link: null,
      linkedin_link: null,
      google_business_page: null,
      project_description: null,
      pp_presentation: 'Trip request from Venkat rao',
      project_logo: '1656141220_ktm-200-duke - Copy.jpg',
      category_name: 'Food Delivery',
      status: 2,
    },
    {
      id: 36,
      project_name: 'OX Project',
      company_name: 'Ras Info Systems',
      estd_year: '02-06-1973',
      website: null,
      ios_link: null,
      android_link: null,
      youtube_link: null,
      facebook_link: null,
      twitter_link: null,
      linkedin_link: null,
      google_business_page: null,
      project_description: null,
      pp_presentation: 'Send Trip request',
      project_logo: '1656141220_ktm-200-duke - Copy.jpg',
      category_name: 'Food Delivery',
      status: 3,
    },
    {
      id: 36,
      project_name: 'AZ Project',
      company_name: 'Ras Info Systems',
      estd_year: '02-06-1973',
      website: null,
      ios_link: null,
      android_link: null,
      youtube_link: null,
      facebook_link: null,
      twitter_link: null,
      linkedin_link: null,
      google_business_page: null,
      project_description: null,
      pp_presentation: 'Send Buy request',
      project_logo: '1656141220_ktm-200-duke - Copy.jpg',
      category_name: 'Food Delivery',
      status: 4,
    },
  ]);

  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: colors.background,
        // alignItems: 'center',
        // justifyContent: 'center',
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          padding: spacing(10),
        }}>
        <TouchableOpacity
          onPress={() => {
            onPressTabNavigation(props.navigation, 'PublisherTabs');
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>Add To Share</Text>
      </View>

      <View
        style={{
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
          paddingHorizontal: spacing(20),
        }}>
        <HeaderTab
          selected={selected}
          value={1}
          onPress={() => setSelected(1)}
          title={'Properties'}
        />
        <HeaderTab
          selected={selected}
          value={2}
          onPress={() => setSelected(2)}
          title={'Products'}
        />
        <HeaderTab
          selected={selected}
          value={3}
          onPress={() => setSelected(3)}
          title={'Services'}
        />
      </View>

      <ScrollView
        style={{
          flex: 1,
          width: '100%',
        }}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {loading ? (
            <View style={GlobleStyles.loaderScreen}>
              <Loader large />
            </View>
          ) : data.length ? (
            selected === 1 ? (
              <MyProperties navigation={props?.navigation} />
            ) : selected === 2 ? (
              <MyProducts navigation={props?.navigation} />
            ) : selected === 3 ? (
              <MyServices navigation={props?.navigation} />
            ) : selected === 4 ? (
              <MyProperties navigation={props?.navigation} />
            ) : null
          ) : (
            <View
              style={[
                styles.container,
                {
                  justifyContent: 'center',
                  marginTop: 25,
                  height: 300,
                  marginBottom: 50,
                  alignItems: 'center',
                  backgroundColor: colors.background,
                },
              ]}>
              <Text style={{fontSize: 20, color: colors.white}}>
                Data not available
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  ViewStyle: {
    justifyContent: 'center',
    alignContent: 'center',
    // width:SCREEN_WIDTH-40,
  },
  ViewStyle2: {
    // flexDirection: 'row',
    marginVertical: spacing(5),
    justifyContent: 'center',
    alignContent: 'center',
  },
  TextStyle: {
    color: colors.white,
    width: (3 * SCREEN_WIDTH) / 10 - 20,
    paddingVertical: spacing(5),
    fontSize: 16,
    textAlign: 'left',
    marginHorizontal: spacing(20),
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,

    fontWeight: '600',
    textAlign: 'center',
    marginLeft: spacing(10),
    marginTop: spacing(3),
  },
});
