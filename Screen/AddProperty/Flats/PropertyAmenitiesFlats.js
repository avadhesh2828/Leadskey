import React, {useEffect, useState} from 'react';
import {TouchableOpacity, View, Text, StyleSheet, Image} from 'react-native';
import CustomTextInput from '../../../Components/CustomTextInput';
import RadioButtonGroups from '../../../Components/radioButtonGroups';
import DocumentPicker from 'react-native-document-picker';
import {colors, spacing} from '../../../constants/appStyles';
import LinearGradient from 'react-native-linear-gradient';
import TextBox from '../../../Components/textBox';
import {TextArea} from '../../../Components/TextArea';
import CheckboxGroups from '../../../Components/checkboxGroups';
import {
  deleteHighlights,
  getAmenitiesData,
  getAmenitiesList,
  updateProjectsAmenities,
} from '../../../api/auth';
import {useUserInfo} from '../../../contexts/userInfo';
import {ActivityIndicator} from 'react-native-paper';

// const optionsAmenities = [
//   {title: 'Swimming Pool', value: 1, selected: false},
//   {title: 'Park', value: 2, selected: false},
//   {title: 'Indoor Games', value: 3, selected: true},
//   {title: 'Gym', value: 4, selected: false},
//   {title: 'CCTV', value: 5, selected: true},
//   {title: 'Window Covering', value: 6, selected: true},
//   {title: 'Car Parking', value: 7, selected: false},
//   {title: 'Electricity', value: 8, selected: false},
// ];

export function PropertyAmenitiesFlats(props) {
  const {selected, setSelected, projectId, setLoading, loading} = props;
  const [discription, setDiscription] = useState('');
  const [selectedRadio, setSelectedRadio] = useState([]);
  const [optionsAmenities, setOptionsAmenities] = useState([]);
  const {onLogin, fcmToken, user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [highlights, setHighlights] = useState(['']);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    getAmenities();
  }, []);

  const addHighlights = () => {
    let tempPropertyDetails = [...highlights];

    tempPropertyDetails.push('');
    setHighlights(tempPropertyDetails);
  };

  const deleteHighlightsItem = value => {
    let tempPropertyDetails = [...highlights];
    const tempFilterObj = tempPropertyDetails.filter(
      (item, index) => value !== index,
    );
    console.log('tempFilterObj', tempFilterObj);

    setHighlights(tempFilterObj);
  };

  const getAmenities = () => {
    setLoading(true);
    getAmenitiesList(phone, mpin, 'Flats')
      .then(data => {
        if (data.status) {
          let tempAmenities = [];
          data?.responseData?.Amenities &&
            data?.responseData?.Amenities.map((item, index) =>
              tempAmenities.push({
                title: item?.amenity_name,
                value: item?.id,
                selected: false,
              }),
            );

          if (tempAmenities.length > 0) {
            setOptionsAmenities(tempAmenities);
            getData(tempAmenities);
          }
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getData = tempAmenities => {
    setLoading(true);
    getAmenitiesData(phone, mpin, projectId)
      .then(async data => {
        if (data.status) {
          let res = data?.responseData;
          console.log('data', data);
          const split_Array =
            await res?.propety_amenities_details?.amenities?.split(',');
          console.log(
            'split_Array',
            split_Array,
            res?.propety_amenities_details?.amenities,
          );

          split_Array?.map((amenities, index) => {
            tempAmenities.map((item, index) => {
              if (item.value == amenities) {
                tempAmenities[index] = {
                  title: item?.title,
                  value: item?.value,
                  selected: true,
                };
              }
            });
          });

          let highlightList = [];
          if (res?.highlights?.length > 0) {
            res?.highlights?.map((item, index) =>
              highlightList.push(item?.highlight_description),
            );
          } else {
            highlightList = [''];
          }
          console.log('tempAmenities', tempAmenities, highlights);
          setOptionsAmenities(tempAmenities);
          setHighlights(highlightList);
          setDiscription(
            res?.propety_amenities_details?.project_description
              ? res?.propety_amenities_details?.project_description
              : '',
          );
          // setAmenities();
        }
      })
      .catch(er => {
        console.log(er);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const setAmenities = (value, index) => {
    let tempObj = [...optionsAmenities];
    console.log('tempObj', tempObj, value, index);
    tempObj[index].selected = !value;
    console.log('tempObj', tempObj);
    setSelectedRadio(tempObj);
  };

  const setHighlightsList = (value, index) => {
    let tempObj = [...highlights];

    tempObj[index] = value;

    setHighlights(tempObj);
  };

  const checkValidation = filterData => {
    if (filterData.length <= 0) {
      setError(true);
      setErrorMsg('Please select atleast one amenities');
      return false;
    }

    // let filterHighlights = highlights.filter((item, index) => !item);
    // console.log('filterData', filterHighlights);
    // if (filterHighlights.length > 0) {
    //   setError(true);
    //   setErrorMsg('Please enter  all highlights  details');
    //   return false;
    // }

    // if (!discription) {
    //   setError(true);
    //   setErrorMsg('Please enter discription');
    //   return false;
    // }
    setError(false);
    return true;
  };

  function onPressNext() {
    let filterData = optionsAmenities
      .filter((item, index) => item?.selected)
      .map(item => item?.value);
    const body = {
      mobile: phone,
      mpin: mpin,
      property_id: projectId,
      amenities: filterData.toString(),
      description: discription,
      highlights: highlights.filter((item, index) => item !== ''),
    };
    if (checkValidation(filterData)) {
      deleteHighlights(phone, mpin, projectId)
        .then(res => {
          setLoading(true);
          if (res.status) {
            updateProjectsAmenities(body)
              .then(data => {
                if (data.status) {
                  setSelected(3);
                  // setProjectId(data?.responseData);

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

  return (
    <View style={{width: '85%', marginHorizontal: 25, marginTop: 10}}>
      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property Amenities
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
      <CheckboxGroups
        title={''}
        selected={selectedRadio}
        setSelected={(value, index) => setAmenities(value, index)}
        options={optionsAmenities}
      />

      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property Highlights
      </Text>

      <View>
        {highlights &&
          highlights.map((item, index) => (
            <View
              style={{
                flexDirection: 'row',
                marginHorizontal: spacing(5),
              }}>
              <View style={{width: '85%'}}>
                <CustomTextInput
                  value={highlights[index]}
                  onChangeText={text => setHighlightsList(text, index)}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  width: '80%',
                }}>
                {highlights.length > 1 ? (
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'flex-end',
                      alignContent: 'flex-end',
                      // backgroundColor: colors.primary,
                    }}
                    onPress={value => deleteHighlightsItem(index)}>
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
                ) : null}
                {highlights.length === index + 1 ? (
                  <TouchableOpacity
                    style={{alignSelf: 'center'}}
                    onPress={() => addHighlights()}>
                    <Text
                      style={{
                        fontSize: 30,
                        color: colors.white,
                        fontWeight: '500',
                        textAlign: 'center',
                      }}>
                      +
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            </View>
          ))}
      </View>

      <Text style={styles.inpuTitle} numberOfLines={2}>
        Property Discription
      </Text>
      <TextArea
        value={discription}
        onChangeText={text => setDiscription(text)}
      />
      <View
        style={{
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
        }}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            marginTop: 30,
            borderRadius: 20,
            width: '40%',
            height: 40,
            alignContent: 'center',
            justifyContent: 'center',
          }}>
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() => setSelected(1)}>
            <TextBox style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
              Previous
            </TextBox>
          </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['#96939e', '#2b263e']}
          style={{
            marginTop: 30,
            borderRadius: 20,
            width: '40%',
            height: 40,
            alignContent: 'center',
            justifyContent: 'center',
          }}>
          <TouchableOpacity
            style={{
              width: 'auto',
              // borderRadius: 5,

              alignItems: 'center',
              justifyContent: 'center',
              // backgroundColor: colors.primary,
            }}
            onPress={() => onPressNext()}>
            <TextBox style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
              Next
            </TextBox>
          </TouchableOpacity>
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
