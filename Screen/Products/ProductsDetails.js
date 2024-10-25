// Import necessary dependencies
import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ScrollView, KeyboardAvoidingView} from 'react-native';
import {TextInput, Button, Text} from 'react-native-paper';
import {useFormik} from 'formik';
import {Utils} from '../../Components/Utils';
import {useNavigation} from '@react-navigation/native';
import {object, string} from 'yup';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {Dropdown} from 'react-native-element-dropdown';
import {
  addProductsDetails,
  getProductsCategories,
  updateProductsDetails,
} from '../../api/products';
import {useUserInfo} from '../../contexts/userInfo';
import TextBox from '../../Components/textBox';
import {colors} from '../../constants/appStyles';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const productsTypeList = [
  {label: 'Wholesale Products', value: 'Wholesale Products'},
  {label: 'Distribution', value: 'Distribution'},
  // Add more states as needed
];

const productsQuantityTypeList = [
  {label: 'Piece', value: 'Piece'},
  {label: 'Litre', value: 'Litre'},
  {label: 'Milli Litre', value: 'Milli Litre'},
  {label: 'Kg', value: 'Kg'},
  {label: 'Gram', value: 'Gram'},
  // Add more states as needed
];

const ProductsDetails = ({
  setSubmitting,
  setSelectedTab,
  productsDetailsById,
  setProductId,
  product_id,
  navigation,
}) => {
  const {
    values,
    touched,
    errors,
    setFieldValue,
    handleBlur,
    handleChange,
    setFieldError,
    setFieldTouched,
    isSubmitting,
    isValid,
  } = useFormik({
    initialValues: {
      categories: '',
      productName: '',
      supplierName: '',
      quantityType: '',
      user: '',
      productType: '',
      minimumOrder: null,
      price_1_5: '',
      price_6_50: '',
      price_51_499: '',
      price_500_900: '',
      price_1000_4999: '',
      price_5k_above: '',
      establishedYear: '',
      franchisingLaunchYear: '',
      headQuarter: '',
      investmentFromRange: '',
      investmentToRange: '',
      spaceFromRequirement: '',
      spaceToRequirement: '',
    },
    validationSchema: object().shape({
      categories: string().trim().required('Please select categories'),
      productName: string().trim().required('Please enter product name'),
      supplierName: string().trim().required('Please enter company name'),
      productType: string().trim().required('Please select product type'),
      // user: string().required('Please select user'),
    }),
    // validateOnMount: true,
  });

  // const {params} = navigation?.state;
  const {user} = useUserInfo();

  const [productsCategoryList, setProductsCategoryListData] = useState([]);
  const profile = user;

  useEffect(() => {
    init();
  }, [profile]);

  useEffect(() => {
    if (Object.keys(productsDetailsById).length > 0) {
      setFieldValue('categories', productsDetailsById?.product?.category_id);
      setFieldValue('productName', productsDetailsById?.product?.product_name);
      setFieldValue(
        'supplierName',
        productsDetailsById?.product?.supplier_name,
      );
      setFieldValue('quantityType', productsDetailsById?.product?.qty_type);
      setFieldValue(
        'minimumOrder',
        productsDetailsById?.product?.minimum_order || null,
      );
      setFieldValue(
        'price_1_5',
        String(productsDetailsById?.product?.price_1_5 || ''),
      );
      setFieldValue(
        'price_6_50',
        String(productsDetailsById?.product?.price_6_50 || ''),
      );
      setFieldValue(
        'price_51_499',
        String(productsDetailsById?.product?.price_51_500 || ''),
      );
      setFieldValue(
        'price_500_900',
        String(productsDetailsById?.product?.price_501_999 || ''),
      );
      setFieldValue(
        'price_1000_4999',
        String(productsDetailsById?.product?.price_1000_4999 || ''),
      );
      setFieldValue(
        'price_5k_above',
        String(productsDetailsById?.product?.price_5000_above || ''),
      );
      setFieldValue(
        'productType',
        String(productsDetailsById?.product?.sale_type),
      );
      setFieldValue('user', productsDetailsById?.product?.user_id);
      setFieldValue('establishedYear', productsDetailsById?.product?.estd_year);
      setFieldValue(
        'franchisingLaunchYear',
        productsDetailsById?.product?.frachise_launch_year,
      );
      setFieldValue('headQuarter', productsDetailsById?.product?.head_quarter);
      setFieldValue(
        'investmentFromRange',
        String(productsDetailsById?.product?.investment_from),
      );
      setFieldValue(
        'investmentToRange',
        String(productsDetailsById?.product?.investment_to),
      );
      setFieldValue(
        'spaceFromRequirement',
        String(productsDetailsById?.product?.space_required_from),
      );
      setFieldValue(
        'spaceToRequirement',
        String(productsDetailsById?.product?.space_required_to),
      );
    }
  }, [productsDetailsById]);

  // Function to handle login
  const init = async () => {
    try {
      setSubmitting(true);
      // const {mobile, password} = values;
      // await getProfile({mobile: '6263416495', mpin: '1234'});
      let res = await getProductsCategories({
        mobile: profile?.mobile,
        mpin: profile?.mpin,
      });
      if (res?.data?.status) {
        console.log('setProductsCategoryListData', res?.data);
        let tempData = [];
        await res?.data?.responseData?.map(
          (item, index) =>
            (tempData[index] = {
              product_category_name: item?.category_name,
              id: item?.id,
            }),
        );
        // if (tempData?.length === res?.data?.responseData?.length) {
        setProductsCategoryListData(tempData);
        // }
        console.log('After', res?.data?.responseData, tempData);
      }
    } catch (exception) {
      console.log('error', exception);
    } finally {
      setSubmitting(false);
    }
    // Implement your login logic here
  };

  const checkValidations = () => {
    const {
      categories,
      productName,
      supplierName,
      quantityType,
      user,
      productType,
      minimumOrder,
      price_1_5,
      price_6_50,
      price_51_499,
      price_500_900,
      price_1000_4999,
      price_5k_above,
    } = values;

    if (!categories) {
      setFieldTouched('categories', true);
      setFieldError('categories', 'Please select categories');
      return false;
    }
    // if (!user) {
    //   setFieldTouched('user', true);
    //   setFieldError('user', 'Please select user');
    //   return false;
    // }

    if (!productType) {
      setFieldTouched('productType', true);
      setFieldError('productType', 'Please select product type');
      return false;
    }

    if (!productName) {
      setFieldTouched('productName', true);
      setFieldError('productName', 'Please select product name');
      return false;
    }

    if (!supplierName) {
      setFieldTouched('supplierName', true);
      setFieldError('supplierName', 'Please enter supplier name ');
      return false;
    }

    return true;
  };

  const onHandleSave = async () => {
    const {
      categories,
      productName,
      supplierName,
      quantityType,
      user,
      productType,
      minimumOrder,
      price_1_5,
      price_6_50,
      price_51_499,
      price_500_900,
      price_1000_4999,
      price_5k_above,
      establishedYear,
      franchisingLaunchYear,
      headQuarter,
      investmentFromRange,
      investmentToRange,
      spaceFromRequirement,
      spaceToRequirement,
    } = values;

    if (checkValidations()) {
      try {
        setSubmitting(true);
        const body = {
          mobile: profile?.mobile,
          mpin: profile?.mpin,
          category_id: categories,
          user_id: profile?.inv_id,
          sale_type: productType,
          product_name: productName,
          supplier_name: supplierName,
          qty_type: quantityType,
          price_1_5: price_1_5,
          price_6_50: price_6_50,
          price_51_500: price_51_499,
          price_501_999: price_500_900,
          price_1000_4999: price_1000_4999,
          price_5000_above: price_5k_above,
          minimum_order: minimumOrder,
          product_id: product_id ? product_id : null,
          estd_year: establishedYear,
          frachise_launch_year: franchisingLaunchYear,
          investment_from: investmentFromRange,
          investment_to: investmentToRange,
          space_required_from: spaceFromRequirement,
          space_required_to: spaceToRequirement,
          head_quarter: headQuarter,
        };

        let res = await (product_id
          ? updateProductsDetails(body)
          : addProductsDetails(body));
        if (res?.data?.status) {
          console.log('addProductsDetails', res?.data?.responseData);
          Toast.show({
            type: 'success',
            text1: 'Add Products successfully!',
          });
        }
        res?.data?.responseData?.product_id
          ? setProductId(res?.data?.responseData?.product_id)
          : null;
        setSelectedTab(2);
      } catch (exception) {
        console.log('exception', exception);
        Toast.show({
          type: 'error',
          text1: 'User already exist',
        });
        // Alert.alert(
        //   errorTitle,
        //   errorMsg || 'Failed to send OTP. Please try again later.',
        //   actions,
        // );
      } finally {
        setSubmitting(false);
      }
    }
  };

  console.log('error<<<<', errors);
  return (
    <View style={{flex: 1, padding: 20, backgroundColor: colors.background}}>
      {/* {props.isSubmitting ? <Loader /> : null} */}
      <KeyboardAvoidingView behavior="position">
        <ScrollView>
          {/* 1st Row */}
          <View style={styles.containerMain}>
            <Text style={styles.title}> Category:</Text>
            <Dropdown
              style={styles.dropdownStyle}
              placeholder="Select category"
              containerStyle={{
                width: '62%',
              }}
              labelField={'product_category_name'}
              valueField={'id'}
              value={values.categories}
              data={productsCategoryList}
              onChange={item => setFieldValue('categories', item?.id)}
              placeholderStyle={{color: colors.background}}
              selectedTextStyle={{color: colors.background}}
              inputSearchStyle={{color: colors.background}}
              itemTextStyle={{color: colors.background}}
            />
          </View>
          {touched.categories && errors.categories ? (
            <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
              {errors.categories}
            </TextBox>
          ) : null}
          {/* <View style={styles.containerMain}>
          <Text style={styles.title}> User:</Text>
          <Dropdown
            labelField={'user_name'}
            valueField={'user_id'}
            placeholder="Select User"
            data={usersListData}
            value={values.user}
            onChange={item => {
              setFieldValue('user', item?.user_id);
            }}
            style={styles.dropdownStyle}
            itemTextStyle={{color: colors.primary}}
            selectedTextStyle={{color: colors.primary}}
            containerStyle={{
              width: '62%',
            }}
          />
        </View>
        {touched.user && errors.user ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.user}
          </TextBox>
        ) : null} */}

          <View style={styles.containerMain}>
            <Text style={styles.title}> Product Type:</Text>
            <Dropdown
              style={styles.dropdownStyle}
              placeholder="Select product type"
              containerStyle={{
                width: '62%',
              }}
              labelField={'label'}
              valueField={'value'}
              value={values.productType}
              data={productsTypeList}
              onChange={item => setFieldValue('productType', item?.value)}
              placeholderStyle={{color: colors.background}}
              selectedTextStyle={{color: colors.background}}
              inputSearchStyle={{color: colors.background}}
              itemTextStyle={{color: colors.background}}
            />
          </View>
          {touched.productType && errors.productType ? (
            <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
              {errors.productType}
            </TextBox>
          ) : null}

          {/* 2nd Row */}
          <View style={styles.containerMain}>
            <Text style={styles.title}>Product Name:</Text>
            <TextInput
              mode="outlined"
              style={styles.input}
              onChangeText={handleChange('productName')}
              value={values.productName}
              placeholder="Enter Product Name"
            />
          </View>
          {touched.productName && errors.productName ? (
            <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
              {errors.productName}
            </TextBox>
          ) : null}
          {/* 3rd Row */}
          <View style={styles.containerMain}>
            <Text style={styles.title}>Supplier Name:</Text>
            <TextInput
              mode="outlined"
              style={styles.input}
              onChangeText={handleChange('supplierName')}
              value={values.supplierName}
              placeholder="Enter Supplier Name"
            />
          </View>
          {touched.supplierName && errors.supplierName ? (
            <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
              {errors.supplierName}
            </TextBox>
          ) : null}
          {/* 4th Row */}
          {values.productType === 'Wholesale Products' ? (
            <View>
              <View style={styles.containerMain}>
                <Text style={styles.title}>Minimum Order:</Text>
                <TextInput
                  mode="outlined"
                  style={styles.input}
                  onChangeText={handleChange('minimumOrder')}
                  value={values.minimumOrder}
                  placeholder="Enter minimum order"
                />
              </View>
              {touched.minimumOrder && errors.minimumOrder ? (
                <TextBox
                  color={colors.red}
                  fontSize={14}
                  style={{...Utils.mb(5)}}>
                  {errors.minimumOrder}
                </TextBox>
              ) : null}
              {/* 6th Row */}

              <View style={styles.containerMain}>
                <Text style={styles.title}> Quantity Type:</Text>
                <Dropdown
                  style={styles.dropdownStyle}
                  placeholder="Select quantity type"
                  containerStyle={{
                    width: '62%',
                  }}
                  labelField={'label'}
                  valueField={'value'}
                  value={values.quantityType}
                  data={productsQuantityTypeList}
                  onChange={item => setFieldValue('quantityType', item?.value)}
                  placeholderStyle={{color: colors.background}}
                  selectedTextStyle={{color: colors.background}}
                  inputSearchStyle={{color: colors.background}}
                  itemTextStyle={{color: colors.background}}
                />
              </View>
              {touched.quantityType && errors.quantityType ? (
                <TextBox
                  color={colors.red}
                  fontSize={14}
                  style={{...Utils.mb(5)}}>
                  {errors.quantityType}
                </TextBox>
              ) : null}
              <Text
                style={[
                  styles.title,
                  {fontWeight: '700', fontSize: 24, marginVertical: 10},
                ]}>
                Pricing
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%',
                  marginVertical: 10,
                }}>
                {/* <View style={styles.containerMain}> */}
                <Text style={styles.title}>1-5</Text>
                <TextInput
                  mode="outlined"
                  style={styles.inputPrice}
                  onChangeText={handleChange('price_1_5')}
                  value={values.price_1_5}
                  placeholder=""
                />

                {/* </View>
          <View style={styles.containerMain}> */}
                <Text style={styles.title}>5-60</Text>
                <TextInput
                  mode="outlined"
                  style={styles.inputPrice}
                  onChangeText={handleChange('price_6_50')}
                  value={values.price_6_50}
                  placeholder=""
                />
              </View>
              {touched.price_1_5 && errors.price_1_5 ? (
                <TextBox
                  color={colors.red}
                  fontSize={14}
                  style={{...Utils.mb(5)}}>
                  {errors.price_1_5}
                </TextBox>
              ) : null}
              {touched.price_6_50 && errors.price_6_50 ? (
                <TextBox
                  color={colors.red}
                  fontSize={14}
                  style={{...Utils.mb(5)}}>
                  {errors.price_6_50}
                </TextBox>
              ) : null}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%',
                  marginVertical: 10,
                }}>
                {/* <View style={styles.containerMain}> */}
                <Text style={styles.title}>51-499</Text>
                <TextInput
                  mode="outlined"
                  style={styles.inputPrice}
                  onChangeText={handleChange('price_51_499')}
                  value={values.price_51_499}
                  placeholder=""
                />

                {/* </View>
          <View style={styles.containerMain}> */}
                <Text style={styles.title}>500-999</Text>
                <TextInput
                  mode="outlined"
                  style={styles.inputPrice}
                  onChangeText={handleChange('price_500_900')}
                  value={values.price_500_900}
                  placeholder=""
                />
              </View>
              {touched.price_500_900 && errors.price_500_900 ? (
                <TextBox
                  color={colors.red}
                  fontSize={14}
                  style={{...Utils.mb(5)}}>
                  {errors.price_500_900}
                </TextBox>
              ) : null}
              {touched.price_51_499 && errors.price_51_499 ? (
                <TextBox
                  color={colors.red}
                  fontSize={14}
                  style={{...Utils.mb(5)}}>
                  {errors.price_51_499}
                </TextBox>
              ) : null}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%',
                  marginVertical: 10,
                }}>
                {/* <View style={styles.containerMain}> */}
                <Text style={styles.title}>1000-4999</Text>
                <TextInput
                  mode="outlined"
                  style={styles.inputPrice}
                  onChangeText={handleChange('price_1000_4999')}
                  value={values.price_1000_4999}
                  placeholder=""
                />

                {/* </View>
          <View style={styles.containerMain}> */}
                <Text style={styles.title}>5k-above</Text>
                <TextInput
                  mode="outlined"
                  style={styles.inputPrice}
                  onChangeText={handleChange('price_5k_above')}
                  value={values.price_5k_above}
                  placeholder=""
                />
              </View>
              {touched.price_1000_4999 && errors.price_1000_4999 ? (
                <TextBox
                  color={colors.red}
                  fontSize={14}
                  style={{...Utils.mb(5)}}>
                  {errors.price_1000_4999}
                </TextBox>
              ) : null}
              {touched.price_5k_above && errors.price_5k_above ? (
                <TextBox
                  color={colors.red}
                  fontSize={14}
                  style={{...Utils.mb(5)}}>
                  {errors.price_5k_above}
                </TextBox>
              ) : null}
            </View>
          ) : (
            <View>
              <View style={styles.containerMain}>
                <Text style={styles.title}>Established Year:</Text>
                <TextInput
                  mode="outlined"
                  style={styles.input}
                  onChangeText={handleChange('establishedYear')}
                  value={values.establishedYear}
                  placeholder="Enter Established Year"
                />

                {touched.establishedYear && errors.establishedYear ? (
                  <TextBox
                    color={colors.red}
                    fontSize={14}
                    style={{...Utils.mb(5)}}>
                    {errors.supplierName}
                  </TextBox>
                ) : null}
              </View>

              <View style={styles.containerMain}>
                <Text style={styles.title}> Launch Year:</Text>
                <TextInput
                  mode="outlined"
                  style={styles.input}
                  onChangeText={handleChange('franchisingLaunchYear')}
                  value={values.franchisingLaunchYear}
                  placeholder="Enter Franchising Launch Year"
                />

                {touched.franchisingLaunchYear &&
                errors.franchisingLaunchYear ? (
                  <TextBox
                    color={colors.red}
                    fontSize={14}
                    style={{...Utils.mb(5)}}>
                    {errors.franchisingLaunchYear}
                  </TextBox>
                ) : null}
              </View>

              <View style={styles.containerMain}>
                <Text style={styles.title}>Head Quarter:</Text>
                <TextInput
                  mode="outlined"
                  style={styles.input}
                  onChangeText={handleChange('headQuarter')}
                  value={values.headQuarter}
                  placeholder="Enter Head Quarter"
                />

                {touched.headQuarter && errors.headQuarter ? (
                  <TextBox
                    color={colors.red}
                    fontSize={14}
                    style={{...Utils.mb(5)}}>
                    {errors.headQuarter}
                  </TextBox>
                ) : null}
              </View>
              <View>
                <Text style={styles.title}>Investment Range(Lakhs) :</Text>
                <TextInput
                  mode="outlined"
                  style={styles.input}
                  onChangeText={handleChange('investmentFromRange')}
                  value={values.investmentFromRange}
                  placeholder="Enter From"
                />
                <Text style={styles.title}>To</Text>
                <TextInput
                  mode="outlined"
                  style={styles.input}
                  onChangeText={handleChange('investmentToRange')}
                  value={values.investmentToRange}
                  placeholder="Enter To"
                />
              </View>
              <View>
                <Text style={styles.title}>Space Requirement(Sqft) :</Text>
                <TextInput
                  mode="outlined"
                  style={styles.input}
                  onChangeText={handleChange('spaceFromRequirement')}
                  value={values.spaceFromRequirement}
                  placeholder="Enter From"
                />
                <Text style={styles.title}>To</Text>
                <TextInput
                  mode="outlined"
                  style={styles.input}
                  onChangeText={handleChange('spaceToRequirement')}
                  value={values.spaceToRequirement}
                  placeholder="Enter To"
                />
              </View>
            </View>
          )}
          <Button
            mode="contained"
            onPress={() => onHandleSave()}
            style={[
              styles.button,
              {...Utils.backgroundColor(colors.background3)},
            ]}>
            Next
          </Button>
        </ScrollView>
      </KeyboardAvoidingView>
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
    width: '65%',
    ...Utils.height(48),
  },
  inputPrice: {
    width: '30%',
    ...Utils.height(48),
  },
  containerMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Utils.my(10),
  },
  button: {
    marginBottom: 16,
    color: colors.white,
    marginHorizontal: '30%',
    justifyContent: 'center',
    alignItems: 'center',
    ...Utils.my(30),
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
  dropdownStyle: {
    backgroundColor: colors.white,
    width: '65%',
    ...Utils.p(6),
    borderColor: colors.borderDarkGray,
    borderWidth: 1,
    ...Utils.borderRadius(4),
  },
  title: {
    fontSize: 16,
    // textAlign: 'center',
    fontWeight: '500',
    color: colors.white,
  },
  linkText: {
    textAlign: 'center',
  },
});

export default ProductsDetails;
