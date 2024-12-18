import { createStackNavigator } from 'react-navigation-stack';
import { createAppContainer } from 'react-navigation';
import Verification from '../Screen/Verification';
import RegisterScreen from '../Screen/RegisterScreen';
import Home from '../Screen/Home';
import SetPassword from '../Screen/SetPassword';
import SetMPIN from '../Screen/SetMPIN';
import VerifyMPIN from '../Screen/VerifyMPIN';
import Login from '../Screen/Login';
import PersonalDetails from '../Screen/PersonalDetails';
import IDProofs from '../Screen/IDProofs';
import BankDetails from '../Screen/BankDetails';
import Wallet from '../Screen/Wallet';
import Gold from '../Screen/Gold';
import Invest from '../Screen/Invest';
import Profile from '../Screen/Profile';
import ProjectDetails from '../Screen/ProjectDetails';
import Header from '../Components/Header';
import React, { useEffect, useState } from 'react';
import BuyGoldCoins from '../Screen/GoldScreens/BuyGoldCoins';
import BuyGoldCoin from '../Screen/GoldScreens/BuyGoldCoin';
import SellGoldCoins from '../Screen/GoldScreens/SellGoldCoins';
import InvestOnGold from '../Screen/GoldScreens/InvestOnGold';
import InvestOnGoldDetails from '../Screen/GoldScreens/InvestOnGoldDetails';
import Reedem from '../Screen/GoldScreens/Reedem';
import ReedemDetails from '../Screen/GoldScreens/ReedemDetails';
import NoNetScreen from '../Screen/NoNetScreen';
import { Button, Linking, Text, TouchableOpacity, View } from 'react-native';
import { useUserInfo } from '../contexts/userInfo';
import ForgetPassword from '../Screen/ForgetPassword';
import VerifyPasswordOtp from '../Screen/ForgetPassword/VerifyPasswordOtp';
import SetForgetPassword from '../Screen/ForgetPassword/SetForgetPassword';
import ForgetMpin from '../Screen/ForgetMpin';
import VerifyMPINOtp from '../Screen/ForgetMpin/VerifyMPINOtp';
import SetForgetMpin from '../Screen/ForgetMpin/SetForgetMpin';
import Projects from '../Screen/Projects';
// import SaveEarn from '../Screen/SaveEarnScreens/Rewards';
// import SaveEarnMain from '../Screen/SaveEarnScreens/index';
import Bid from '../Screen/Bid';
import PostProject from '../Screen/PostProject';
import MyProjects from '../Screen/PostProject/MyProjects';
import Notification from '../Screen/Notification/index';
import { colors, spacing } from '../constants/appStyles';
import AboutUs from '../Screen/AboutUs';
import BuyRequestsList from '../Screen/PostProject/BuyRequestsList';
import LinearGradient from 'react-native-linear-gradient';
import Home2 from '../Screen/Home2';
import ProfileExpert from '../Screen/ProfileExpert/index';
import Leads from '../Screen/Leads';
import TelecallerTabs from '../Screen/Telecaller/TelecallerTabs';
import PublisherTabs from '../Screen/Publisher/PublisherTabs';
import TelecallerAssignProject from '../Screen/Publisher/TelecallerAssignProject';
// from '../Screen/Telecaller/TelecallerAssignProject';
import PublisherRequest from '../Screen/Publisher/PublisherRequest';
// '../Screen/Telecaller/PublisherRequest';
// from '../Screen/Telecaller/TelecallerRequest';
import CallReports from '../Screen/Telecaller/CallReports';
import AddTelecallerProfile from '../Screen/Telecaller/AddTelecallerProfile';
import TelecallerRequest from '../Screen/Telecaller/TelecallerRequest';
//  from '../Screen/Publisher/RequestFromPublisher';
import MyProjectTelecaller from '../Screen/Telecaller/myProjectTelecaller';
import MarketingCall from '../Screen/Telecaller/myProjectTelecaller/marketingCall';
// '../Screen/Telecaller/myProjectTelecaller/MarketingCall';
import CallReportsDropDown from '../Screen/Telecaller/CallReportsDropDown';
import CallsList from '../Screen/Telecaller/CallsList';
import CallsListTelecaller from '../Screen/Telecaller/CallsListTelecaller';
import CallsListPublisher from '../Screen/Publisher/MyTelecallers/CallsListPublisher/index';
import TelecallerTelemarketingProjects from '../Screen/Telecaller/TelecallerTelemarketingProject';
import MyCallbackRequests from '../Screen/Leads/MyCallbackRequests';
import MySiteVisitRequests from '../Screen/Leads/MySiteVisitRequests';
import MyRealEstateProject from '../Screen/RealEstate/MyRealEstateProject';
import TelecallerSubscriptionFeeScreen from '../Screen/Telecaller/TelecallerSubscriptionFee';

import Ionicons from 'react-native-vector-icons/Ionicons';
import RealEstates from '../Screen/RealEstate';
import GradientButton from '../Components/button/gradientButton';
import RealEstateDetail from '../Screen/RealEstateDetail';
import ConfirmationDialog from '../Components/confirmationDialog';
import TelemarketingProjects from '../Screen/TelemarketingProjects';
import TelemarketingBudget from '../Screen/TelemarketingProjects/TelemarketingBudget';

import MyTelecallers from '../Screen/Publisher/MyTelecallers';
import TelecallerEarnings from '../Screen/Telecaller/TelecallerEarnings';
import getAppConfig from '../config/appconfig';
import Landing from '../Screen/Landing';
import Dashboard from '../Screen/Dashboard';
import AddProperty from '../Screen/AddProperty/AddProperty';
import Flats from '../Screen/AddProperty/Flats/Flats';
import Plots from '../Screen/AddProperty/OpenPlots/OpenPlots';
import Villas from '../Screen/AddProperty/Villas/Villas';
import MyProperties from '../Screen/MyProperties';
import PublisherProperty from '../Screen/PublisherProperty';
import CallingContact from '../Screen/CallingContact';
import AcceptCallsListPublisher from '../Screen/Publisher/AcceptCallsListPublisher';
import MyPropertiesSetting from '../Screen/MyPropertiesSetting';
import AgentBankDetails from '../Screen/AgentBankDetails';
import AgentProfile from '../Screen/AgentProfile';
import AgentExperience from '../Screen/AgentExperience';
import AgentProperties from '../Screen/AgentDashboard/AgentProperties';
import AgentLandingScreen from '../Screen/AgentDashboard/AgentLandingScreen';
import AgentsPropertiesDetails from '../Screen/AgentDashboard/AgentsPropertiesDetails';
import AgentsSubscriptionFee from '../Screen/AgentDashboard/AgentsSubscriptionFee';
import AgentVerification from '../Screen/AgentVerification';
import AgentsPublisherProperties from '../Screen/Publisher/AgentsPublisherProperties';
import MyPropertiesAgentsSetting from '../Screen/MyPropertiesAgentsSetting';
import TelecallerAssignAgentsProject from '../Screen/AgentDashboard/TelecallerAssignAgentsProject';
import EnquiriesAgentForm from '../Screen/EnquiriesAgentForm';
import AuthAgentEnquiries from '../Screen/AgentDashboard/AuthAgentEnquiries';
import RealEstateAgents from '../Screen/AgentDashboard/RealEstateAgents';
import AgentsDetails from '../Screen/AgentDashboard/AgentsDetails';
import Help from '../Screen/Help';
import { deleteMyProperty, myRealestateProjects } from '../api/auth';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import Services from '../Screen/Services';
import ServicesDetails from '../Screen/ServicesDetails';
import ShareAndEarn from '../Screen/ShareAndEarn';
import AddBudget from '../Screen/ShareAndEarn/AddBudget';
import SharingsDetails from '../Screen/ShareAndEarn/SharingsDetails';
import AddServices from '../Screen/AddServices';
import ServicesListScreen from '../Screen/ServicesListScreen';
import ShareAndEarnUser from '../Screen/ShareAndEarnUser';
import AddProducts from '../Screen/Products';

import ProductsListScreen from '../Screen/ProductsListScreen';
import AdBannerPostingScreen from '../Screen/AdBannerPostingScreen';
import AdvertisementListScreen from '../Screen/AdvertisementListScreen';
import ProductsShowCase from '../Screen/Products/ProductsShowCase';
import ProductsDetails from '../Screen/ProductsDetails';
import SharingsDetailsUser from '../Screen/ShareAndEarnUser/SharingsDetails';
import SharingsDetailsPublisher from '../Screen/ShareAndEarn/SharingsDetails';
import TotalSharingsUser from '../Screen/ShareAndEarnUser/TotalSharingsUser';
import TotalSharingsPublisher from '../Screen/ShareAndEarn/TotalSharingsPublisher';
import AssignTelecaller from '../Screen/Publisher/AssignTelecaller';
import Contact from '../Screen/Contact';
//import TeleCaller from '../Components/Telecaller';
import TeleCaller from '../Components/Telecaller/index';
import AddTelecallerShift from '../Screen/Telecaller/AddTelecallerShift';
import DedicatedTeleCaller from '../Components/Telecaller/index';
import ChooseTeleCaller from '../Components/Telecaller/ChooseTeleCaller';

const Title = ({ title, color }) => (
  <Text
    style={{ fontSize: 20, fontWeight: 'bold', color: color || colors.white }}>
    {title}
  </Text>
);

const headerStyle = {
  backgroundColor: colors.background,
  fontSize: 16,
};

const headerGradientStyle = {
  backgroundColor: '#2f3248',
  fontSize: 16,
};

const headerTintColor = '#fff';

const RealEstateRightButton = props => {
  const { user } = useUserInfo();

  const phone = user?.mobile;
  const mpin = user?.mpin;
  console.log('props', props);
  const [showDialog, setShowDialog] = useState(false);
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const [propertyData, setPropertyData] = useState([]);
  const [showPropertyDialog, setShowPropertyDialog] = useState(false);

  useEffect(() => {
    getPropertyData();
  }, []);

  const getPropertyData = () => {
    // setLoading(true);
    myRealestateProjects(phone, mpin)
      .then(data => {
        if (data.status) {
          // let Projects = data.responseData?.Projects || [];
          // let reProjects = data.responseData?.Real_Estate_Project || [];
          setPropertyData(data.responseData);
          console.log('myRealestateProjects', data);
          // setFilterList([...Projects, ...reProjects]);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        console.log('Projects finally bllock');
        // setLoading(false);
      });
  };

  const deleteProperties = () => {
    setShowPropertyDialog(false);
    props?.navigation.navigate('MyProperties');
  };

  const onEditProperty = () => {
    setShowPropertyDialog(false);
    let screen = propertyData[propertyData?.length - 1]?.property_type;
    props.navigation.navigate(screen, {
      projectId: propertyData[propertyData?.length - 1]?.id,
    });
  };
  return (
    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
      <GradientButton
        onPress={() => {
          propertyData.length > 0 &&
            !propertyData[propertyData?.length - 1]?.image1
            ? setShowPropertyDialog(true)
            : props.navigation.navigate('AddProperty');
        }}>
        <Ionicons name="add" size={spacing(24)} color="white" />
      </GradientButton>
      <ConfirmationDialog
        visible={showDialog}
        confirmText="Goto website"
        hideCancel={true}
        onRequestClose={() => setShowDialog(false)}
        title="This feature available in website only"
        onConfirm={() => {
          Linking.openURL(`${siteBaseUrl}/investor/post-real-estate-project`);
          setShowDialog(false);
        }}
      />
      <ConfirmationDialog
        visible={showPropertyDialog}
        confirmText="Complete"
        cancelText="Delete"
        onRequestClose={() => setShowPropertyDialog(false)}
        title="One property pending. complete that or delete to add new one"
        onCancel={() => {
          deleteProperties();
        }}
        onConfirm={() => {
          onEditProperty();
        }}
      />
    </View>
  );
};

const screens = {
  // Register: { screen: RegisterScreen },
  // Login: { screen: Login },
  // SetPassword: { screen: SetPassword },
  // SetMPIN: { screen: SetMPIN },

  // IDProofs: { screen: IDProofs },

  // loginMPIN:{screen:loginMPIN},
  // TeleCaller: {
  //   screen: TeleCaller,
  //   navigationOptions: {
  //     headerShown: false,
  //   },
  // },

  VerifyMPIN: {
    screen: VerifyMPIN,
    navigationOptions: {
      headerShown: false,
    },
  },

  DedicatedTeleCaller: {
    screen: DedicatedTeleCaller,
    navigationOptions: {
      headerShown: false,
    },
  },
  AddTelecallerShift: {
    screen: AddTelecallerShift,
    navigationOptions: {
      headerTitle: () => <Title title="Telecaller Shift" />,
      headerStyle,
      headerTintColor,
    },
  },

  ChooseTeleCaller: {
    screen: ChooseTeleCaller,
    navigationOptions: {
      headerShown: false,
    },
  },

  Contact: {
    screen: Contact,
    navigationOptions: {
      headerShown: false,
    },
  },

  AssignTelecaller: {
    screen: AssignTelecaller,
    navigationOptions: {
      headerShown: false,
    },
  },

  ProductsDetails: {
    screen: ProductsDetails,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="Product Details" />,
        headerStyle,
        headerTintColor,
        // headerRight: () => <RealEstateRightButton navigation={navigation} />,
      };
    },
  },

  ProductsShowCase: {
    screen: ProductsShowCase,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="Products" />,
        headerStyle,
        headerTintColor,
        // headerRight: () => <RealEstateRightButton navigation={navigation} />,
      };
    },
  },

  AdvertisementListScreen: {
    screen: AdvertisementListScreen,
    navigationOptions: {
      headerShown: false,
    },
  },

  AdBannerPostingScreen: {
    screen: AdBannerPostingScreen,
    navigationOptions: {
      headerShown: false,
    },
  },

  ProductsListScreen: {
    screen: ProductsListScreen,
    navigationOptions: {
      headerShown: false,
    },
  },

  AddProducts: {
    screen: AddProducts,
    navigationOptions: {
      headerShown: false,
    },
  },

  ShareAndEarnUser: {
    screen: ShareAndEarnUser,
    navigationOptions: {
      headerShown: false,
    },
  },

  ServicesListScreen: {
    screen: ServicesListScreen,
    navigationOptions: {
      headerShown: false,
    },
  },

  AddServices: {
    screen: AddServices,
    navigationOptions: {
      headerShown: false,
    },
  },

  Home: {
    screen: Home,
    navigationOptions: {
      headerShown: false,
    },
  },

  AddBudget: {
    screen: AddBudget,
    navigationOptions: {
      headerShown: false,
    },
  },

  SharingsDetailsUser: {
    screen: SharingsDetailsUser,
    navigationOptions: {
      headerShown: false,
    },
  },

  SharingsDetailsPublisher: {
    screen: SharingsDetailsPublisher,
    navigationOptions: {
      headerShown: false,
    },
  },

  TotalSharingsUser: {
    screen: TotalSharingsUser,
    navigationOptions: {
      headerShown: false,
    },
  },

  TotalSharingsPublisher: {
    screen: TotalSharingsPublisher,
    navigationOptions: {
      headerShown: false,
    },
  },
  ShareAndEarn: {
    screen: ShareAndEarn,
    navigationOptions: {
      headerShown: false,
    },
  },

  Help: {
    screen: Help,
    navigationOptions: {
      headerShown: false,
    },
  },

  AgentsDetails: {
    screen: AgentsDetails,
    navigationOptions: {
      headerShown: false,
    },
  },

  RealEstateAgents: {
    screen: RealEstateAgents,
    navigationOptions: {
      headerShown: false,
    },
  },

  AuthAgentEnquiries: {
    screen: AuthAgentEnquiries,
    navigationOptions: {
      headerShown: false,
    },
  },

  EnquiriesAgentForm: {
    screen: EnquiriesAgentForm,
    navigationOptions: {
      headerShown: false,
    },
  },

  MyPropertiesAgentsSetting: {
    screen: MyPropertiesAgentsSetting,
    navigationOptions: {
      headerShown: false,
    },
  },

  TelecallerAssignAgentsProject: {
    screen: TelecallerAssignAgentsProject,
    navigationOptions: {
      headerTitle: () => <Title title="Assigned Telecaller To Agents" />,
      headerStyle,
      headerTintColor,
    },
  },

  AgentsPublisherProperties: {
    screen: AgentsPublisherProperties,
    navigationOptions: {
      headerShown: false,
    },
  },

  AgentBankDetails: {
    screen: AgentBankDetails,
    // navigationOptions: {
    //   headerTitle: () => <Title title="Verification Details" />,
    //   headerStyle,
    //   headerTintColor,

    // },
    navigationOptions: {
      headerShown: false,
    },
  },

  AgentVerification: {
    screen: AgentVerification,
    navigationOptions: {
      headerTitle: () => <Title title="Verification" />,
      headerStyle,
      headerTintColor,
    },
  },

  AgentsSubscriptionFee: {
    screen: AgentsSubscriptionFee,
    navigationOptions: {
      headerTitle: () => <Title title="Agents Subscription Fee" />,
      headerStyle,
      headerTintColor,
    },
  },

  AgentLandingScreen: {
    screen: AgentLandingScreen,
    navigationOptions: {
      headerShown: false,
    },
  },

  AgentProperties: {
    screen: AgentProperties,
    navigationOptions: {
      headerShown: false,
    },
  },

  AgentsPropertiesDetails: {
    screen: AgentsPropertiesDetails,
    navigationOptions: {
      headerShown: false,
    },
  },

  AgentExperience: {
    screen: AgentExperience,
    navigationOptions: {
      headerTitle: () => <Title title="Experience" />,
      headerStyle,
      headerTintColor,
    },
  },
  AgentProfile: {
    screen: AgentProfile,
    navigationOptions: {
      headerShown: false,
    },
  },

  MyPropertiesSetting: {
    screen: MyPropertiesSetting,
    navigationOptions: {
      headerShown: false,
    },
  },

  AcceptCallsListPublisher: {
    screen: AcceptCallsListPublisher,
    navigationOptions: {
      headerShown: false,
    },
  },

  CallingContact: {
    screen: CallingContact,
    navigationOptions: {
      headerShown: false,
    },
  },

  TelecallerTabs: {
    screen: TelecallerTabs,
    navigationOptions: {
      headerTitle: () => <Title title="Telecaller Dashboard" />,
      headerStyle,
      headerTintColor,
    },
  },

  Dashboard: {
    screen: Dashboard,
    navigationOptions: {
      headerShown: false,
    },
  },

  MyProperties: {
    screen: MyProperties,
    navigationOptions: {
      headerShown: false,
    },
  },

  AddProperty: {
    screen: AddProperty,
    navigationOptions: {
      headerShown: false,
    },
  },

  Flats: {
    screen: Flats,
    navigationOptions: {
      headerShown: false,
    },
  },

  Plots: {
    screen: Plots,
    navigationOptions: {
      headerShown: false,
    },
  },
  Villas: {
    screen: Villas,
    navigationOptions: {
      headerShown: false,
    },
  },

  PublisherProperty: {
    screen: PublisherProperty,
    navigationOptions: {
      headerShown: false,
    },
  },

  Home2: {
    screen: Home2,
    navigationOptions: {
      headerTitle: () => <Title title="Navigation" />,
      headerStyle,
      headerTintColor,
    },
  },

  AddTelecallerProfile: {
    screen: AddTelecallerProfile,
    navigationOptions: {
      headerTitle: () => <Title title="Telecaller Profile" />,
      headerStyle,
      headerTintColor,
    },
  },

  PublisherTabs: {
    screen: PublisherTabs,
    navigationOptions: {
      headerTitle: () => <Title title="Owners / Sellers" />,
      headerStyle,
      headerTintColor,
    },
  },
  TelecallerAssignProject: {
    screen: TelecallerAssignProject,
    navigationOptions: {
      headerTitle: () => <Title title="Telecallers" />,
      headerStyle,
      headerTintColor,
    },
  },
  PublisherRequest: {
    screen: PublisherRequest,
    navigationOptions: {
      headerTitle: () => <Title title="Telecaller Requests" />,
      headerStyle,
      headerTintColor,
    },
  },
  CallReports: {
    screen: CallReports,
    navigationOptions: {
      headerTitle: () => <Title title="Call Reports" />,
      headerStyle,
      headerTintColor,
    },
  },

  TelecallerSubscriptionFeeScreen: {
    screen: TelecallerSubscriptionFeeScreen,
    navigationOptions: {
      headerTitle: () => <Title title="Telecaller Subscription Fee" />,
      headerStyle,
      headerTintColor,
    },
  },
  TelecallerRequest: {
    screen: TelecallerRequest,
    navigationOptions: {
      headerTitle: () => <Title title="Publisher Request" />,
      headerStyle,
      headerTintColor,
    },
  },
  TelecallerEarnings: {
    screen: TelecallerEarnings,
    navigationOptions: {
      headerTitle: () => <Title title="Telecaller Earnings" />,
      headerStyle,
      headerTintColor,
    },
  },
  MyProjectTelecaller: {
    screen: MyProjectTelecaller,
    navigationOptions: {
      headerTitle: () => <Title title="My Projects " />,
      headerStyle,
      headerTintColor,
    },
  },
  MarketingCall: {
    screen: MarketingCall,
    navigationOptions: {
      headerShown: false,
    },
  },
  CallReportsDropDown: {
    screen: CallReportsDropDown,
    navigationOptions: {
      headerTitle: () => <Title title="Call Reports" />,
      headerStyle,
      headerTintColor,
    },
  },
  CallsListTelecaller: {
    screen: CallsListTelecaller,
    navigationOptions: {
      headerTitle: () => <Title title="Calls List" />,
      headerStyle,
      headerTintColor,
    },
  },
  CallsListPublisher: {
    screen: CallsListPublisher,
    navigationOptions: {
      headerTitle: () => <Title title="Calls List Publisher" />,
      headerStyle,
      headerTintColor,
    },
  },
  TelecallerTelemarketingProjects: {
    screen: TelecallerTelemarketingProjects,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="Telemarketing" />,
        headerStyle,
        headerTintColor,
        headerRight: () => (
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('AddTelecallerProfile');
              }}>
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                colors={['#96939e', '#2b263e']}
                style={{
                  marginRight: 10,
                  // backgroundColor: colors.primaryLight,
                  borderRadius: 15,
                  padding: 8,
                  paddingHorizontal: 15,
                  flexDirection: 'row',
                }}>
                <Ionicons name="create" size={spacing(24)} color="white" />
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: colors.white,
                  }}>
                  {' '}
                  Edit Profile
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ),
      };
    },
    // navigationOptions: {
    //   headerTitle: () => <Title title="Telemarketing Projects" />,
    //   headerStyle,
    //   headerTintColor,
    // },
  },
  Notification: {
    screen: Notification,
    navigationOptions: {
      headerTitle: () => <Title title="Notification" />,
      headerStyle,
      headerTintColor,
    },
  },
  Projects: {
    screen: Projects,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="Projects" />,
        headerStyle,
        headerTintColor,
        headerRight: () => (
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('PostProject');
              }}>
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                colors={['#96939e', '#2b263e']}
                style={{
                  marginRight: 10,
                  // backgroundColor: colors.primaryLight,
                  borderRadius: 15,
                  padding: 8,
                  paddingHorizontal: 15,
                  flexDirection: 'row',
                }}>
                <Ionicons name="add" size={spacing(24)} color="white" />
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: colors.white,
                  }}>
                  {' '}
                  Post a Project
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ),
      };
    },
  },

  TelemarketingProjects: {
    screen: TelemarketingProjects,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="Projects to telemarketing" />,
        headerStyle,
        headerTintColor,
        // headerRight: () => <RealEstateRightButton />,
      };
    },
  },

  TelemarketingBudget: {
    screen: TelemarketingBudget,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="Add Budget" />,
        headerStyle,
        headerTintColor,
        // headerRight: () => <RealEstateRightButton />,
      };
    },
  },

  RealEstates: {
    screen: RealEstates,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="Realestate" />,
        headerStyle,
        headerTintColor,
        headerRight: () => <RealEstateRightButton navigation={navigation} />,
      };
    },
  },

  RealEstateDetail: {
    screen: RealEstateDetail,
    navigationOptions: {
      headerTitle: () => null,
      headerStyle,
      headerTintColor,
    },
  },

  Services: {
    screen: Services,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="Services" />,
        headerStyle,
        headerTintColor,
        // headerRight: () => <RealEstateRightButton navigation={navigation} />,
      };
    },
  },

  ServicesDetails: {
    screen: ServicesDetails,
    navigationOptions: {
      headerTitle: () => null,
      headerStyle,
      headerTintColor,
    },
  },

  MyCallbackRequests: {
    screen: MyCallbackRequests,
    navigationOptions: {
      headerTitle: () => <Title title="My Callback Requests" />,
      headerStyle,
      headerTintColor,
    },
  },
  MySiteVisitRequests: {
    screen: MySiteVisitRequests,
    navigationOptions: {
      headerTitle: () => <Title title="My Site Visit Requests" />,
      headerStyle,
      headerTintColor,
    },
  },
  MyRealEstateProject: {
    screen: MyRealEstateProject,
    navigationOptions: {
      headerTitle: () => <Title title="My RealEstate Project" />,
      headerStyle,
      headerTintColor,
      headerRight: () => <RealEstateRightButton />,
    },
  },

  ProjectDetails: {
    screen: ProjectDetails,
    navigationOptions: {
      headerTitle: () => null,
      headerStyle,
      headerTintColor,
    },
  },
  PostProject: {
    screen: PostProject,
    navigationOptions: {
      headerTitle: () => <Title title="Post A Project" />,
      headerStyle,
      headerTintColor,
    },
  },
  MyProjects: {
    screen: MyProjects,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="My Projects" />,
        headerStyle,
        headerTintColor,
        headerRight: () => (
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('BuyRequestsList');
              }}>
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                colors={['#96939e', '#2b263e']}
                style={{
                  marginRight: 10,
                  // backgroundColor: colors.primaryLight,
                  borderRadius: 15,
                  padding: 8,
                  paddingHorizontal: 15,
                }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: colors.white,
                  }}>
                  Buy Requests
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ),
      };
    },
  },
  BuyRequestsList: {
    screen: BuyRequestsList,
    navigationOptions: {
      headerTitle: () => <Title title="Leads" />,
      headerStyle,
      headerTintColor,
    },
  },
  // SaveEarnMain: {
  //   screen: SaveEarnMain,
  //   navigationOptions: {
  //     headerTitle: () => <Title title="Save & Earn" color="#000" />,
  //   },
  // },
  // SaveEarn: {
  //   screen: SaveEarn,
  //   navigationOptions: {
  //     headerTitle: () => <Title title="Rewards" color="#000" />,
  //   },
  // },
  PersonalDetails: {
    screen: PersonalDetails,
    navigationOptions: {
      headerTitle: () => <Title title="Personal Details" />,
      headerStyle,
      headerTintColor,
    },
  },
  IDProofs: {
    screen: IDProofs,
    navigationOptions: {
      headerTitle: () => <Title title="KYC ID-Proofs" />,
      headerStyle,
      headerTintColor,
    },
  },
  BankDetails: {
    screen: BankDetails,
    navigationOptions: {
      headerTitle: () => <Title title="Bank Details" />,
      headerStyle,
      headerTintColor,
    },
  },
  AgentBankDetails: {
    screen: AgentBankDetails,
    navigationOptions: {
      headerTitle: () => <Title title="Verification Details" />,
      headerStyle,
      headerTintColor,
    },
  },

  ForgetMpin: {
    screen: ForgetMpin,
    navigationOptions: {
      headerShown: false,
    },
  },
  VerifyMPINOtp: {
    screen: VerifyMPINOtp,
    navigationOptions: {
      headerTitle: () => <Title title="Forget m-PIN" />,
      headerStyle,
      headerTintColor,
    },
  },
  SetForgetMpin: {
    screen: SetForgetMpin,
    navigationOptions: {
      headerTitle: () => <Title title="Forget m-PIN" />,
      headerStyle,
      headerTintColor,
    },
  },
  ForgetPassword: {
    screen: ForgetPassword,
    navigationOptions: {
      headerTitle: () => <Title title="Forget Password" />,
      headerStyle,
      headerTintColor,
    },
  },
  VerifyPasswordOtp: {
    screen: VerifyPasswordOtp,
    navigationOptions: {
      headerTitle: () => <Title title="Forget Password" />,
      headerStyle,
      headerTintColor,
    },
  },
  SetForgetPassword: {
    screen: SetForgetPassword,
    navigationOptions: {
      headerTitle: () => <Title title="Forget Password" />,
      headerStyle,
      headerTintColor,
    },
  },

  Wallet: {
    screen: Wallet,
    navigationOptions: {
      headerTitle: () => <Title title="Wallet" />,
      headerStyle,
      headerTintColor,
    },
  },
  // Gold :{screen:Gold},
  BuyGoldCoins: {
    screen: BuyGoldCoins,
    navigationOptions: {
      headerTitle: () => <Title title="Buy Gold Coins" color="#000" />,
    },
  },
  BuyGoldCoin: {
    screen: BuyGoldCoin,
    navigationOptions: {
      headerTitle: () => <Title title="Buy Gold Coin" color="#000" />,
    },
  },
  SellGoldCoins: {
    screen: SellGoldCoins,
    navigationOptions: {
      headerTitle: () => <Title title="Sell Gold Coins" color="#000" />,
    },
  },
  InvestOnGold: {
    screen: InvestOnGold,
    navigationOptions: {
      headerTitle: () => <Title title="Invest on Gold" color="#000" />,
    },
  },
  InvestOnGoldDetails: {
    screen: InvestOnGoldDetails,
    navigationOptions: {
      headerTitle: () => <Title title="Invest on Gold" color="#000" />,
    },
  },
  Reedem: { screen: Reedem },
  ReedemDetails: {
    screen: ReedemDetails,
    navigationOptions: {
      headerTitle: () => <Title title="Reedem" color="#000" />,
    },
  },
  Invest: {
    screen: Invest,
    navigationOptions: {
      headerTitle: () => <Title title="Invest" />,
      headerStyle,
      headerTintColor,
    },
  },
  Bid: { screen: Bid },
  Profile: {
    screen: Profile,
    navigationOptions: {
      headerTitle: () => <Title title="Profile" />,
      headerStyle,
      headerTintColor,
    },
  },
  AboutUs: {
    screen: AboutUs,
    navigationOptions: {
      headerTitle: () => <Title title="About" />,
      headerStyle,
      headerTintColor,
    },
  },
  ProfileExpert: {
    screen: ProfileExpert,
    navigationOptions: ({ navigation }) => {
      return {
        headerTitle: () => <Title title="Profile Expert" />,
        headerStyle,
        headerTintColor,
        headerRight: () => (
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Leads');
              }}>
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                colors={['#96939e', '#2b263e']}
                style={{
                  marginRight: 10,
                  // backgroundColor: colors.primaryLight,
                  borderRadius: 15,
                  padding: 8,
                  paddingHorizontal: 15,
                  flexDirection: 'row',
                }}>
                {/* <Ionicons name="add" size={spacing(24)} color="white" /> */}
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: colors.white,
                  }}>
                  Leads
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ),
      };
    },
  },
  Leads: {
    screen: Leads,
    navigationOptions: {
      headerTitle: () => <Title title="Leads" />,
      headerStyle,
      headerTintColor,
    },
  },
  MyTelecallers: {
    screen: MyTelecallers,
    navigationOptions: {
      headerTitle: () => <Title title="Assigned Telecallers" />,
      headerStyle,
      headerTintColor,
    },
  },
};

const Loginstack = {
  // Landing: {
  //   screen: Landing,
  //   navigationOptions: {
  //     headerShown: false,
  //   },
  // },

  Register: {
    screen: RegisterScreen,
    navigationOptions: {
      headerShown: false,
    },
  },

  Login: {
    screen: Login,
    navigationOptions: {
      headerShown: false,
    },
  },
  ForgetPassword: {
    screen: ForgetPassword,
    navigationOptions: {
      headerShown: false,
    },
  },
  VerifyPasswordOtp: {
    screen: VerifyPasswordOtp,
    navigationOptions: {
      headerShown: false,
    },
  },
  SetForgetPassword: {
    screen: SetForgetPassword,
    navigationOptions: {
      headerTitle: () => <Title title="Forget Password" />,
      headerStyle,
      headerTintColor,
    },
  },

  SetPassword: {
    screen: SetPassword,
    navigationOptions: {
      headerTitle: () => <Title title="Set m-PIN" />,
      headerStyle: { backgroundColor: '#374158' },
      headerTintColor,
    },
  },
  Verification: {
    screen: Verification,
    navigationOptions: {
      headerTitle: () => <Title title="Verification" />,
      headerStyle: { backgroundColor: '#374158' },
      headerTintColor,
    },
  },
  SetMPIN: {
    screen: SetMPIN,
    navigationOptions: {
      headerTitle: () => (
        <Title title="Set Password and m-PIN" color={colors.white} />
      ),
      headerStyle: { backgroundColor: colors.background },
    },
  },

  // PersonalDetails: {screen: PersonalDetails},
};
const noNetstackdata = {
  // VerifyMPIN: {screen: VerifyMPIN},

  NoNetScreen: {
    screen: NoNetScreen,
    navigationOptions: {
      headerTitle: () => <Title title="No Internet" />,
      headerStyle,
      headerTintColor,
    },
  },
};

const Stack = createAppContainer(createStackNavigator(Loginstack));
const HomeStack = createAppContainer(createStackNavigator(screens));
const NoNetstack = createAppContainer(createStackNavigator(noNetstackdata));
function Routes() {
  const { isSignIn, netInfo = {}, user = {} } = useUserInfo();
  console.log('Routes isSignInd', isSignIn, netInfo);

  if (!netInfo.isConnected) {
    return <NoNetstack />;
  }

  return isSignIn ? <HomeStack /> : <Stack />;
}

export default Routes;
