// Import necessary dependencies
import React, {useEffect} from 'react';
import {View, StyleSheet, Pressable} from 'react-native';
import {TextInput, Button, Text} from 'react-native-paper';
import {useFormik} from 'formik';
import {Utils} from '../../Components/Utils';
import {object} from 'yup';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {updateProductsFAQDetails} from '../../api/products';
import {ScrollView} from 'react-native-gesture-handler';
import {useUserInfo} from '../../contexts/userInfo';
import TextBox from '../../Components/textBox';
import {colors} from '../../constants/appStyles';

const ProductHighlights = ({
  setSubmitting,
  setSelectedTab,
  product_id,
  productsDetailsById,
  navigation,
}) => {
  const {user} = useUserInfo();
  const profile = user;

  const {
    values,
    touched,
    errors,
    handleBlur,
    handleChange,
    setFieldError,
    setFieldTouched,

    isValid,
    setFieldValue,
  } = useFormik({
    initialValues: {
      products: [{info: ''}],
      faq: [{question: '', answer: ''}],
      website: '',
      socialMedia: '',
      youtube: '',
      description: '',
    },
    validationSchema: object().shape({
      // mobile: string()
      //   .trim()
      //   .required()
      //   .max(10)
      //   .min(10)
      //   .matches(/^[6-9]\d{9}$/, 'Invalid Number'),
      // userName: string().trim().required(),
    }),
    validateOnMount: true,
  });

  useEffect(() => {
    let tempProducts = [];
    let tempFAQs = [];
    if (productsDetailsById?.details_info?.length > 0) {
      productsDetailsById?.details_info.map(item =>
        tempProducts.push({info: String(item?.product_details)}),
      );
      setFieldValue('products', tempProducts);
      console.log('tempProducts', tempProducts);
    }
    if (productsDetailsById?.faqs?.length > 0) {
      productsDetailsById?.faqs.map(item =>
        tempFAQs.push({question: item?.faq, answer: item?.answer}),
      );
      setFieldValue('faq', tempFAQs);
      console.log('tempFAQs', tempFAQs);
    }

    setFieldValue('website', productsDetailsById?.product?.website);
    setFieldValue(
      'socialMedia',
      productsDetailsById?.product?.social_media_link,
    );
    setFieldValue('youtube', productsDetailsById?.product?.youtube_link);
    setFieldValue(
      'description',
      productsDetailsById?.product?.product_description,
    );
  }, []);

  const addFaqs = () => {
    const {faq} = values;
    let tempFAQs = [...faq];

    tempFAQs.push({question: '', answer: ''});
    setFieldValue('faq', tempFAQs);
  };

  const deleteFaqsItem = value => {
    const {faq} = values;
    let tempFAQs = [...faq];
    const tempFilterObj = tempFAQs.filter((item, index) => value !== index);
    console.log('tempFilterObj', tempFilterObj);

    setFieldValue('faq', tempFilterObj);
  };
  const setFaqsList = (value, index, key) => {
    const {faq} = values;
    let tempObj = [...faq];

    tempObj[index][`${key}`] = value;
    console.log('setHighlightsList', tempObj);
    setFieldValue('faq', tempObj);
  };

  const addProducts = () => {
    const {products} = values;
    let tempPropertyDetails = [...products];

    tempPropertyDetails.push({info: ''});
    setFieldValue('products', tempPropertyDetails);
  };

  const deleteProductsItem = value => {
    const {products} = values;
    let tempPropertyDetails = [...products];
    const tempFilterObj = tempPropertyDetails.filter(
      (item, index) => value !== index,
    );
    console.log('tempFilterObj', tempFilterObj);

    setFieldValue('products', tempFilterObj);
  };

  const setProductsList = (value, index) => {
    const {products} = values;
    let tempObj = [...products];

    tempObj[index].info = value;
    console.log('setHighlightsList', tempObj);
    setFieldValue('products', tempObj);
  };

  const checkValidations = () => {
    const {products, description} = values;
    if (!products[0]?.info) {
      setFieldError('products', 'Please select atleast one product');
      return false;
    }

    if (!description) {
      setFieldError('description', 'Please enter project description');
      return false;
    }

    return true;
  };

  const onHandleSave = async () => {
    if (checkValidations()) {
      try {
        setSubmitting(true);
        const body = {
          mobile: profile?.mobile,
          mpin: profile?.mpin,
          product_id: product_id,
          product_details: values.products,
          faqs:
            values.faq[0].answer === '' && values.faq[0].question === ''
              ? []
              : values.faq,
          product_description: values.description,
          website: values.website,
          social_media_link: values.socialMedia,
          youtube_link: values.youtube,
        };
        console.log('body', body);
        let res = await updateProductsFAQDetails(body);
        if (res) {
          Toast.show({
            type: 'success',
            text1: 'Add Products successfully!',
          });
          setSelectedTab(3);
        }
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

  return (
    <View style={{flex: 1, padding: 20, backgroundColor: colors.background}}>
      <ScrollView>
        {/* 1st Row */}

        {/* 2nd Row */}
        <View style={styles.containerMain}>
          <Text style={styles.title}>Products Details</Text>
        </View>
        {values?.products &&
          values?.products.map((item, index) => (
            <View style={styles.containerMain}>
              <TextInput
                mode="outlined"
                style={styles.input}
                onChangeText={value => setProductsList(value, index)}
                value={item.info}
                placeholder="Enter Products Details"
              />
              {values.products.length === index + 1 ? (
                <Pressable onPress={() => addProducts()}>
                  <MCIcon name="plus" size={30} color={colors.white} />
                </Pressable>
              ) : null}
              {values.products.length > 1 ? (
                <Pressable onPress={() => deleteProductsItem(index)}>
                  <MCIcon name="delete" size={30} color={colors.white} />
                </Pressable>
              ) : null}
            </View>
          ))}

        {errors.products ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.products}
          </TextBox>
        ) : null}

        <View style={{...Utils.my(10)}}>
          <Text style={styles.title}>Description</Text>
          <TextInput
            mode="outlined"
            onChangeText={handleChange('description')}
            value={values.description}
            multiline
            numberOfLines={4}
            style={{...Utils.my(10)}}
            placeholder="Enter description"
          />
        </View>
        {errors.description ? (
          <TextBox color={colors.red} fontSize={14} style={{...Utils.mb(5)}}>
            {errors.description}
          </TextBox>
        ) : null}

        <View style={styles.containerMain}>
          <Text style={styles.title}>Website Link</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('website')}
            value={values.website}
            placeholder="Enter Website Link"
          />
        </View>
        <View style={styles.containerMain}>
          <Text style={styles.title}>Social Media</Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('socialMedia')}
            value={values.socialMedia}
            placeholder="Enter Social Media"
          />
        </View>
        <View style={styles.containerMain}>
          <Text style={styles.title}>Youtube </Text>
          <TextInput
            mode="outlined"
            style={styles.input}
            onChangeText={handleChange('youtube')}
            value={values.youtube}
            placeholder="Enter Youtube Link"
          />
        </View>

        <View style={styles.containerMain}>
          <Text style={styles.title}>FAQs</Text>
        </View>
        {values?.faq &&
          values?.faq.map((item, index) => (
            <>
              <Text style={[styles.title, {marginVertical: 10}]}>{`Question ${
                index + 1
              }`}</Text>
              <View style={styles.containerMain}>
                <TextInput
                  mode="outlined"
                  style={styles.input}
                  onChangeText={value => setFaqsList(value, index, 'question')}
                  value={item?.question}
                  placeholder="Enter Question"
                />
                {values.faq.length === index + 1 ? (
                  <Pressable onPress={() => addFaqs()}>
                    <MCIcon name="plus" size={30} color={colors.white} />
                  </Pressable>
                ) : null}
                {values.faq.length > 1 ? (
                  <Pressable onPress={() => deleteFaqsItem(index)}>
                    <MCIcon name="delete" size={30} color={colors.white} />
                  </Pressable>
                ) : null}
              </View>
              <TextInput
                mode="outlined"
                style={styles.input}
                onChangeText={value => setFaqsList(value, index, 'answer')}
                value={item?.answer}
                placeholder="Enter Answer"
              />
            </>
          ))}
        <View
          style={{
            width: '100%',
            justifyContent: 'space-between',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Button
            mode="contained"
            onPress={() => setSelectedTab(1)}
            style={[
              styles.button,
              {...Utils.backgroundColor(colors.background3)},
            ]}>
            Previous
          </Button>
          <Button
            mode="contained"
            onPress={() => onHandleSave()}
            style={[
              styles.button,
              {...Utils.backgroundColor(colors.background3)},
            ]}>
            Next
          </Button>
        </View>
      </ScrollView>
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
  containerMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Utils.my(10),
  },
  button: {
    marginBottom: 16,
    color: colors.white,
    width: '30%',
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
    backgroundColor: colors.background3,
    width: '65%',
    ...Utils.p(6),
    borderColor: colors.borderGray,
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

export default ProductHighlights;
