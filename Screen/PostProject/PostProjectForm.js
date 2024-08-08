import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Loader from '../../Components/loader';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';
import Toast from 'react-native-toast-message';
import {getCategories} from '../../api/auth';
import {Dropdown} from 'react-native-element-dropdown';
import {colors, spacing, fontSizes} from '../../constants/appStyles';
import ReachTextEditor from '../../Components/ReachTextEditor';

export default function PostProjectForm(props) {
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [isSubmit, setIsSubmit] = useState(false);
  const [isFocus, setIsFocus] = useState(false);
  const [CategoryData, setCategoryData] = useState([]);
  const [cat_id, setCat_id] = useState(null);
  const [project_name, setProject_name] = useState('');
  const [company_name, setCompany_name] = useState('');
  const [estd_year, setEstd_year] = useState('');
  const [website, setWebsite] = useState('');
  const [android_link, setAndroid_link] = useState('');
  const [ios_link, setIos_link] = useState('');
  const [youtube_link, setYoutube_link] = useState('');
  const [facebook_link, setFacebook_link] = useState('');
  const [twitter_link, setTwitter_link] = useState('');
  const [linkedin_link, setLinkedin_link] = useState('');
  const [google_business_page, setGoogle_business_page] = useState('');

  const getCategory = () => {
    setLoading(true);
    getCategories(phone, mpin)
      .then(data => {
        if (data.status) {
          // const reversed = new Map([...map1].reverse());
          setCategoryData(data.responseData);
          console.log('Categories data is ', data.responseData);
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
    getCategory();
  }, []);

  function onPressSubmit() {
    // setIsSubmit(true);
    // console.log('Bid function called', phone, mpin, project_id, amount);
    // if (amount === '') {
    //   Toast.show({
    //     type: 'error',
    //     text1: 'Please Enter Amount !',
    //   });
    //   setIsBid(false);
    //   return;
    // } else {
    //   storeBid(phone, mpin, project_id, amount)
    //     .then(data => {
    //       if (data.status) {
    //         // const reversed = new Map([...map1].reverse());
    //         // setData(data.responseData);
    //         console.log('Bid api data ', data);
    //         Toast.show({
    //           type: 'success',
    //           text1: data.message,
    //         });
    //       }
    //     })
    //     .catch(er => {
    //       console.log(er);
    //     })
    //     .finally(() => {
    //       // console.log('Projects finally bllock');
    //       setAmount('');
    //       setIsBid(false);
    //     });
    // }
  }

  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        alignItems: 'center',
        backgroundColor: '#fff',
        // justifyContent: 'center',
      }}>
      {isLoading ? (
        <View style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
          <Loader large />
        </View>
      ) : (
        <ScrollView style={{flex: 1, width: '100%'}}>
          <View
            style={{
              //   width: '90%',
              marginTop: spacing(20),
              marginHorizontal: spacing(30),
            }}>
            <View
              style={{
                // flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View
                style={{
                  flex: 1,
                  alignItems: 'flex-start',
                  marginBottom: spacing(5),
                }}>
                <TextBox>Category Name</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <Dropdown
                  style={[styles.dropdown, isFocus && {borderColor: 'black'}]}
                  placeholderStyle={{color: colors.background}}
                  selectedTextStyle={{color: colors.background}}
                  inputSearchStyle={{color: colors.background}}
                  itemTextStyle={{color: colors.background}}
                  iconStyle={styles.iconStyle}
                  data={CategoryData}
                  search
                  maxHeight={200}
                  labelField="category_name"
                  valueField="id"
                  placeholder={!isFocus ? 'Select Category' : '...'}
                  searchPlaceholder="Search..."
                  // value={cat_id}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={item => {
                    setCat_id(item.id);
                    setIsFocus(false);
                  }}
                />
              </View>
            </View>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Project Name</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Project Name"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={project_name}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setProject_name(text)}
                />
              </View>
            </View>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Company Name</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Company Name"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={company_name}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setCompany_name(text)}
                />
              </View>
            </View>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Established Year</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Established Year"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={estd_year}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setEstd_year(text)}
                />
              </View>
            </View>
            {/* 1 */}
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Website</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Website Link"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={website}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setWebsite(text)}
                />
              </View>
            </View>
            {/* 2 */}
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Android App Link</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Android App Link"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={android_link}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setAndroid_link(text)}
                />
              </View>
            </View>
            {/* 3 */}
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>IOS App Link</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter IOS App Link"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={ios_link}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setIos_link(text)}
                />
              </View>
            </View>
            {/* 4 */}
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Youtube Link</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Youtube Link"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={youtube_link}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setYoutube_link(text)}
                />
              </View>
            </View>
            {/* 5 */}
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Facebook Link</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Facebook Link"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={facebook_link}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setFacebook_link(text)}
                />
              </View>
            </View>
            {/* 6 */}
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Twitter Link</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Twitter Link"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={twitter_link}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setTwitter_link(text)}
                />
              </View>
            </View>
            {/* 7 */}
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>LinkedIn Link</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter LinkedIn Link"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={linkedin_link}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setLinkedin_link(text)}
                />
              </View>
            </View>
            {/* 8 */}
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Google Business Page</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <TextInput
                  selectionColor={colors.primary}
                  placeholder="Enter Google Business Page"
                  placeholderTextColor={'#888'}
                  //   keyboardType="numeric"
                  value={google_business_page}
                  //caretHidden={true}
                  //   editable={false}
                  style={styles.textInput}
                  onChangeText={text => setGoogle_business_page(text)}
                />
              </View>
            </View>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                marginBottom: spacing(20),
              }}>
              <View style={{flex: 1, marginBottom: spacing(5)}}>
                <TextBox>Description</TextBox>
              </View>
              <View style={{flex: 1, width: '100%'}}>
                <ReachTextEditor />
              </View>
            </View>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
              {isSubmit ? (
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                    backgroundColor: 'white',
                    borderColor: '#ddd',
                    // borderWidth: 1,
                    borderRadius: 25,
                    width: '90%',
                    height: 40,
                    marginVertical: 20,
                    marginTop: 20,
                    // position: 'absolute',
                    // bottom: 0,
                  }}>
                  <Loader large />
                </View>
              ) : (
                <TouchableOpacity
                  style={{
                    backgroundColor: isSubmit ? colors.gray : colors.primary,
                    borderColor: '#ddd',
                    // borderWidth: 1,
                    borderRadius: 25,
                    width: '90%',
                    height: 40,
                    marginVertical: 20,
                    marginTop: 20,
                    // position: 'absolute',
                    // bottom: 0,
                  }}
                  onPress={() => onPressSubmit()}
                  disabled={isSubmit}>
                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      alignSelf: 'center',
                      // borderWidth: 1,
                      flex: 1,
                    }}>
                    <TextBox
                      style={{
                        fontSize: 18,
                        fontWeight: 'bold',
                        color: colors.white,
                      }}>
                      Save
                    </TextBox>
                  </View>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  priceText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  container: {
    backgroundColor: 'white',
    padding: 16,
  },
  dropdown: {
    height: spacing(50),
    borderColor: '#E5E5E5',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: spacing(40),
    fontSize: 16,
  },
  textInput: {
    paddingHorizontal: spacing(20),
    borderRadius: spacing(10),
    backgroundColor: 'white',
    borderWidth: spacing(2),
    fontSize: fontSizes.body3,
    borderColor: '#E5E5E5',
    textAlign: 'left',
    color: colors.black,
    padding: spacing(5),
  },
});
