import React, {useState, useEffect} from 'react';
import {TouchableOpacity, View, Text, StyleSheet, Image} from 'react-native';
import CustomTextInput from '../../../Components/CustomTextInput';
import RadioButtonGroups from '../../../Components/radioButtonGroups';
import DocumentPicker from 'react-native-document-picker';
import {colors, spacing} from '../../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import TextBox from '../../../Components/textBox';
import DatePicker from 'react-native-date-picker';
import {dateFormatDDMMYYYY, dateFormatYYYYMMDD} from '../../../util/DateFormat';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  deleteFlats,
  getPropertyDetailsData,
  updateProjectsDetails,
} from '../../../api/auth';
import {useUserInfo} from '../../../contexts/userInfo';
import {ActivityIndicator} from 'react-native';
import Loader from '../../../Components/loader';
import moment from 'moment';

const options = [
  {title: 'Ready To Occupy', value: 'Ready To Occupy'},
  {title: 'Handovered in', value: 'Handovered in'},
];

export function PropertyDetailsFlats(props) {
  const {selected, setSelected, projectId} = props;

  const [reraId, setReraId] = useState('');

  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedRadio, setSelectedRadio] = useState(options[0].value);
  const [loadingProject, setLoadingProject] = useState(false);
  const [dateConst, setDateConst] = useState(new Date());
  const {user} = useUserInfo();

  const [propertyDetails, setPropertyDetails] = useState([
    {
      bhk: '',
      area: '',
      qty: '',
      price: '',
    },
  ]);

  const phone = user?.mobile;
  const mpin = user?.mpin;

  const addProperties = () => {
    let tempPropertyDetails = [...propertyDetails];
    const tempObj = {
      bhk: '',
      area: '',
      qty: '',
      price: '',
    };
    console.log();
    tempPropertyDetails.push(tempObj);
    setPropertyDetails(tempPropertyDetails);
  };

  const deleteProperties = value => {
    let tempPropertyDetails = [...propertyDetails];
    const tempFilterObj = tempPropertyDetails.filter(
      (item, index) => value !== index,
    );
    console.log('tempFilterObj', tempFilterObj);

    setPropertyDetails(tempFilterObj);
  };

  useEffect(() => {
    console.log('new Date()', new Date());
    getData();
  }, []);

  const onChangeInput = (index, key, value) => {
    let tempObj = [...propertyDetails];
    console.log('Before ', tempObj);
    tempObj[index][key] = value;
    console.log('after ', tempObj);
    setPropertyDetails(tempObj);
  };

  const getFileName = uri => {
    const arr = uri.split('/');
    return arr[arr.length - 1];
  };

  const checkValidation = () => {
    let filterData = propertyDetails.filter(
      (item, index) => !item.bhk || !item.area || !item.qty || !item.price,
    );
    console.log('filterData', filterData);
    if (filterData.length > 0) {
      setError(true);
      setErrorMsg('Please enter  all property  details ');
      return false;
    }
    // if(!reraId){
    //   setError(true)
    //   setErrorMsg("Please enter rera id")
    //   return false
    // }

    if (selectedRadio === 'Handovered in' && !dateConst) {
      setError(true);
      setErrorMsg('Please select date of possession');
      return false;
    }
    setError(false);
    return true;
  };

  function onPressNext() {
    console.log('selected', selected);

    const body = {
      mobile: phone,
      mpin: mpin,
      property_id: projectId,
      possession:
        selectedRadio === 'Ready To Occupy' ? 'Ready To Occupy' : dateConst,
      rera_id: reraId,
      property_type: 'Flats',
      flats: propertyDetails,
    };
    if (checkValidation()) {
      setLoading(true);
      deleteFlats(phone, mpin, projectId)
        .then(res => {
          if (res.status) {
            updateProjectsDetails(body)
              .then(data => {
                console.log('Projects Data  ', data);
                if (data.status) {
                  setSelected(2);
                  // setProjectId(data?.responseData);
                  console.log('Projects Data  ', data);
                  // props.navigation.navigate(selected, {
                  //   projectId: data?.responseData?.property_id,
                  // });
                }
              })
              .catch(er => {
                console.log(er);
              })
              .finally(() => {
                setLoading(false);
              });
          }
        })
        .catch(er => {
          setError(true);
          setErrorMsg('Something went wrong  ....');
          console.log(er);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }

  const getData = async () => {
    setLoadingProject(true);
    getPropertyDetailsData(phone, mpin, projectId)
      .then(async data => {
        console.log('Projects Data  ', data);
        if (data.status) {
          let res = data?.responseData;
          setReraId(
            res?.propety_details?.rera_id ? res?.propety_details?.rera_id : '',
          );
          setSelectedRadio(
            res?.propety_details?.property_possession === 'Ready To Occupy'
              ? options[0].value
              : options[1]?.value,
          );
          setDateConst(
            res?.propety_details?.property_possession === 'Ready To Occupy'
              ? new Date()
              : res?.propety_details?.property_possession
              ? moment(res?.propety_details?.property_possession)?._d
              : new Date(),
          );
          console.log(
            'moment(res?.propety_details?.property_possession)?._d ',
            moment(res?.propety_details?.property_possession)._d,
          );

          let tempData = [];
          if (res?.flats?.length > 0) {
            await res?.flats?.map((item, index) => {
              tempData.push({
                bhk: String(item?.bhk),
                area: String(item?.area),
                qty: String(item?.qty),
                price: String(item?.price),
              });
            });
          } else {
            tempData.push({
              bhk: '',
              area: '',
              qty: '',
              price: '',
            });
          }
          console.log('tempData  ', tempData);
          setPropertyDetails(tempData);
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoadingProject(false);
      });
  };
  return loadingProject ? (
    <View style={{flex: 1, justifyContent: 'center'}}>
      <Loader large />
    </View>
  ) : (
    <View style={{width: '85%', marginHorizontal: 25}}>
      {console.log('propertyDetails', propertyDetails, dateConst)}
      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property
      </Text>
      <View>
        {error && (
          <TextBox
            style={{
              fontSize: 16,
              margin: 15,
              color: '#f00',
              textAlign: 'center',
            }}>
            {errorMsg}
          </TextBox>
        )}
      </View>
      {propertyDetails &&
        propertyDetails.map((item, index) => (
          <View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '80%',
              }}>
              <Text style={styles.inpuTitle} numberOfLines={2}>
                {index + 1 + '. '}Property Details
              </Text>
              {propertyDetails?.length <= 1 ? null : (
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'flex-end',
                    alignContent: 'flex-end',
                    // backgroundColor: colors.primary,
                  }}
                  onPress={value => deleteProperties(index)}>
                  <Image
                    style={{
                      width: spacing(30),
                      height: spacing(30),
                      marginHorizontal: 10,
                      // borderRadius: 25,
                      tintColor: colors.white,
                    }}
                    resizeMode="contain"
                    source={require('../../../assets/icon_images/delete.png')}
                  />
                </TouchableOpacity>
              )}
            </View>
            <CustomTextInput
              value={item?.bhk}
              placeholder={'Bedrooms'}
              onChangeText={text => onChangeInput(index, 'bhk', text)}
            />

            <CustomTextInput
              value={item?.area}
              placeholder={'Area Sqft'}
              onChangeText={text => onChangeInput(index, 'area', text)}
            />

            <CustomTextInput
              value={item?.qty}
              placeholder={'No. of Flats'}
              onChangeText={text => onChangeInput(index, 'qty', text)}
            />
            <CustomTextInput
              value={item?.price}
              placeholder={'Price(Sqft)'}
              onChangeText={text => onChangeInput(index, 'price', text)}
            />
          </View>
        ))}

      <TouchableOpacity
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          alignContent: 'flex-end',
          // backgroundColor: colors.primary,
        }}
        onPress={value => addProperties(value)}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            marginTop: 30,
            borderRadius: 20,

            alignContent: 'center',
            justifyContent: 'center',
            marginHorizontal: 10,
            marginVertical: 5,
            paddingHorizontal: spacing(15),
          }}>
          <Text
            style={[
              styles.inpuTitle,
              {
                fontSize: 14,
              },
            ]}
            numberOfLines={2}>
            Add More
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      <RadioButtonGroups
        title={'Possession'}
        selected={selectedRadio}
        setSelected={setSelectedRadio}
        options={options}
      />

      {selectedRadio === 'Handovered in' ? (
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: 10,
            paddingHorizontal: 10,
            // paddingVertical: 5,
          }}
          onPress={() => setOpen(true)}>
          <View style={{marginRight: -30, zIndex: 10, marginTop: -10}}>
            <Ionicons name="calendar-outline" color="white" size={20} />
          </View>
          <Text
            style={{
              paddingHorizontal: 20,
              borderRadius: 10,
              backgroundColor: colors.background3,
              borderWidth: 1,
              fontSize: 16,
              borderColor: colors.background3,
              textAlign: 'left',
              color: colors.white,
              paddingHorizontal: 5,
              paddingLeft: 40,
              marginTop: spacing(10),
              marginBottom: spacing(15),
              paddingVertical: 15,
              // width: '100%',
              flex: 1,
            }}>
            {' '}
            {moment(dateConst).format('MMMM-YYYY')}
          </Text>
          <DatePicker
            modal
            mode="date"
            open={open}
            // minimumDate={new Date()}
            date={dateConst}
            onConfirm={date => {
              setOpen(false);
              setDateConst(date);
              console.log('date', date, typeof date, dateConst);
            }}
            onCancel={() => {
              setOpen(false);
            }}
          />
        </TouchableOpacity>
      ) : null}

      <CustomTextInput
        value={reraId}
        placeholder={'Rera ID'}
        onChangeText={text => setReraId(text)}
      />

      <View
        style={{
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: 10,
        }}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            marginTop: 30,
            borderRadius: 20,
            width: '50%',
            height: 40,
            alignContent: 'center',
            justifyContent: 'center',
          }}>
          {loading ? (
            <ActivityIndicator
              size={'large'}
              color={colors.primary}></ActivityIndicator>
          ) : (
            <TouchableOpacity
              style={{
                width: 'auto',
                // borderRadius: 5,

                alignItems: 'center',
                justifyContent: 'center',
                // backgroundColor: colors.primary,
              }}
              onPress={() => onPressNext()}>
              <TextBox
                style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                Next
              </TextBox>
            </TouchableOpacity>
          )}
        </LinearGradient>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inpuTitle: {
    margin: 10,
    fontSize: 18,
    color: colors.white,
    fontWeight: '500',
    width: '100%',
  },
});
