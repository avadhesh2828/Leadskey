// Import necessary dependencies
import React, {useEffect, useState} from 'react';
import {View, StyleSheet, TouchableOpacity, Text} from 'react-native';
import {useFormik} from 'formik';
import {Utils} from '../../Components/Utils';
import {object, string} from 'yup';
import {getUsersList} from '../../redux/actions/user';
import AppHeader from '../../Components/Header';
import Loader from '../../Components/loader';
import onPressTabNavigation from '../../util/navigation';
import ProductsDetails from './ProductsDetails';
import MediaDetails from './MediaDetails';
import {getProductsDetailsById} from '../../api/products';
import ProductHighlights from './ProductHighlights';
import {useUserInfo} from '../../contexts/userInfo';
import {colors, isIos, spacing} from '../../constants/appStyles';
//
import Ionicons from 'react-native-vector-icons/Ionicons';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const AddProducts = props => {
  const {
    values,
    touched,
    errors,
    handleBlur,
    handleChange,
    setFieldError,
    setFieldTouched,
    setSubmitting,
    isSubmitting,
    isValid,
  } = useFormik({
    initialValues: {
      mobile: '',
      userName: '',
    },
    validationSchema: object().shape({
      mobile: string()
        .trim()
        .required()
        .max(10)
        .min(10)
        .matches(/^[6-9]\d{9}$/, 'Invalid Number'),
      userName: string().trim().required(),
    }),
  });

  const navigation = props?.navigation;
  const params = props?.navigation?.state?.params;
  const {user} = useUserInfo();
  const profile = user;

  const [productsDetailsById, setProductDetailsData] = useState({});
  const [selectedTab, setSelectedTab] = useState(1);
  const [productId, setProductId] = useState('');
  // const [productsDetailsById, setProductDetailsData] = useState({});

  console.log('onCallShareProperty<<<<,', props);

  useEffect(() => {
    setProductId(params?.product_id);
    getProductDetailsData();
  }, [params?.product_id]);

  // useEffect(() => {
  //   getProductDetailsData();
  // }, []);

  // Function to handle login

  const getProductDetailsData = async () => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      setProductDetailsData({});
      let res = await getProductsDetailsById({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
        product_id: params?.product_id,
      });
      console.log('params?.product_id,', params, res);
      if (res?.data?.status) {
        onSelectTab(res?.data?.responseData);
        setProductDetailsData(res?.data?.responseData);
        // setProductDetailsData(res?.data?.responseData);
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const onSelectTab = data => {
    // let filterData = data?.property_type.filter(
    //   (item, index) => !item.bhk || !item.area || !item.qty || !item.price,
    // );
    console.log('onSelectTab', data);
    if (!data?.product_details?.product?.price_5000_above) {
      setSelectedTab(1);
      return false;
    } else if (!data?.product_details?.faqs[0]?.question) {
      setSelectedTab(2);
      return false;
    } else if (!data?.product_details?.product?.image1) {
      setSelectedTab(3);
      return false;
    } else {
      setSelectedTab(1);
      return false;
    }
  };

  return (
    <View style={{flex: 1}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: spacing(10),
          backgroundColor: colors.background,
        }}>
        <TouchableOpacity
          onPress={() => {
            onPressTabNavigation(
              props?.navigation,
              params?.from === 'publisher'
                ? 'PublisherProperty'
                : 'ProductsListScreen',
            );
          }}>
          <Ionicons
            name="chevron-back-outline"
            size={30}
            color={colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.realstateText}>Add products</Text>
      </View>
      {isSubmitting ? <Loader /> : null}
      {selectedTab === 1 ? (
        <ProductsDetails
          productsDetailsById={productsDetailsById}
          isSubmitting={isSubmitting}
          setSubmitting={setSubmitting}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          product_id={productId}
          setProductId={setProductId}
          navigation={navigation}
        />
      ) : selectedTab === 2 ? (
        <ProductHighlights
          productsDetailsById={productsDetailsById}
          isSubmitting={isSubmitting}
          setSubmitting={setSubmitting}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          product_id={productId}
          navigation={navigation}
        />
      ) : selectedTab === 3 ? (
        <MediaDetails
          productsDetailsById={productsDetailsById}
          isSubmitting={isSubmitting}
          setSubmitting={setSubmitting}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          product_id={productId}
          navigation={navigation}
        />
      ) : (
        <ProductsDetails
          productsDetailsById={productsDetailsById?.product_details}
          isSubmitting={isSubmitting}
          setSubmitting={setSubmitting}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          product_id={productId}
          navigation={navigation}
        />
      )}
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginBottom: 16,
  },
  linkButton: {
    color: 'blue',
  },
  logoComponenet: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    ...Utils.width(150),
    ...Utils.height(150),
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  linkText: {
    textAlign: 'center',
  },
  realstateText: {
    fontSize: 18,
    color: colors.white,
    fontWeight: '600',
  },
});

export default AddProducts;
