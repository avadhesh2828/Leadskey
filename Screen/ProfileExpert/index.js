import React, {useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import TextBox from '../../Components/textBox';
import {colors, SCREEN_WIDTH, spacing} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ImagePicker from 'react-native-image-crop-picker';
import {Dropdown} from 'react-native-element-dropdown';

import MultiSelect from 'react-native-multiple-select';

export default function ProfileExpert(props) {
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [dob, setDob] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [fb, setFB] = useState('');
  const [instagram, setInstagram] = useState('');
  const [linked_in, setLinked_in] = useState('');
  const [youtube, setYoutube] = useState('');
  const [twitter, setTwitter] = useState('');
  const [website, setWebsite] = useState('');
  const [IOS_app, setIOS_app] = useState('');
  const [android_app, setAndroid_app] = useState('');
  const [about_me, setAbout_me] = useState('');
  const [image, setImage] = useState(null);

  const [isFocus, setIsFocus] = useState(false);
  const [ProjectCategoryData, setProjectCategoryData] = useState([
    {project_name: 'Playing chess'},
    {project_name: 'listing songs'},
  ]);
  const [project_id, setProject_id] = useState(null);

  const items = [
    {
      id: '92iijs7yta',
      name: 'Ondo',
    },
    {
      id: 'a0s0a8ssbsd',
      name: 'Ogun',
    },
    {
      id: '16hbajsabsd',
      name: 'Calabar',
    },
    {
      id: 'nahs75a5sg',
      name: 'Lagos',
    },
    {
      id: '667atsas',
      name: 'Maiduguri',
    },
    {
      id: 'hsyasajs',
      name: 'Anambra',
    },
    {
      id: 'djsjudksjd',
      name: 'Benue',
    },
    {
      id: 'sdhyaysdj',
      name: 'Kaduna',
    },
    {
      id: 'suudydjsjd',
      name: 'Abuja',
    },
  ];

  const [selectedItems, setSelectedItems] = useState([]);

  const onSelectedItemsChange = selectedItems => {
    setSelectedItems(selectedItems);
  };

  const pickSingle = (cropit, circular = false, mediaType) => {
    ImagePicker.openPicker({
      width: 500,
      height: 500,
      cropping: cropit,
      cropperCircleOverlay: circular,
      sortOrder: 'none',
      compressImageMaxWidth: 1000,
      compressImageMaxHeight: 1000,
      compressImageQuality: 1,
      compressVideoPreset: 'MediumQuality',
      includeExif: true,
      cropperStatusBarColor: 'white',
      cropperToolbarColor: 'white',
      cropperActiveWidgetColor: 'white',
      cropperToolbarWidgetColor: '#3498DB',
    })
      .then(image => {
        console.log('received image', image);

        setImage(image);
      })
      .catch(e => {
        console.log(e);
        // Alert.alert(e.message ? e.message : e);
      });
  };

  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <ScrollView
        style={{
          // alignItems: 'center',
          flex: 1,
          padding: 10,
          // justifyContent: 'space-around',
        }}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            width: SCREEN_WIDTH,
            // height: 100,
            // overflow: 'hidden',
          }}>
          <View
            style={{
              borderRadius: 10,
              borderWidth: 1,
              borderColor: colors.primary,
              width: 120,
              height: 120,
              justifyContent: 'center',
            }}>
            <Image
              style={{
                width: 100,
                height: 100,
                resizeMode: 'center',
                alignSelf: 'center',
              }}
              source={{uri: `${image?.path}`}}
              // source={require('../../assets/logo.png')}
            />
            <TouchableOpacity
              style={{position: 'absolute', bottom: -15, right: -15}}
              onPress={() => {
                pickSingle(true, true, false);
              }}>
              <Ionicons name="camera" size={40} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.ViewStyle}>
          {/* <View style={[styles.ViewStyle2,{width:SCREEN_WIDTH-100}]}> */}

          {/* </View> */}

          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Name :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Full Name"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setName(text);
              }}
              value={name}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Phone :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Phone Number"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setPhone(text);
              }}
              value={phone}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Email :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Email"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setEmail(text);
              }}
              value={email}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Location :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Location"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setLocation(text);
              }}
              value={location}
            />
          </View>

          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Qualification :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Qualification"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setQualification(text);
              }}
              value={qualification}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Experience :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Experience (years)"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setExperience(text);
              }}
              value={experience}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>DOB :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Date of Birth (DD/MM/YYYY)"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setQualification(text);
              }}
              value={qualification}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Portfolio :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Portfolio (link)"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setPortfolio(text);
              }}
              value={portfolio}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={[styles.TextStyle, {width: SCREEN_WIDTH - 60}]}>
              Social media Links :-
            </Text>
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>FB :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Facebook"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setFB(text);
              }}
              value={fb}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Instagram :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Profile Pic"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setInstagram(text);
              }}
              value={instagram}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Linked in :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Linked in"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setLinked_in(text);
              }}
              value={linked_in}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Youtube :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Youtube"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setYoutube(text);
              }}
              value={youtube}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Twitter :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Twitter"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setTwitter(text);
              }}
              value={twitter}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Website :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="website"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setWebsite(text);
              }}
              value={website}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>IOS App :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="IOS App"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setIOS_app(text);
              }}
              value={IOS_app}
            />
          </View>
          <View style={styles.ViewStyle2}>
            <Text style={styles.TextStyle}>Android App :</Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              // placeholder="Android App"
              placeholderTextColor={colors.white}
              style={styles.TextInputStyle}
              onChangeText={text => {
                setAndroid_app(text);
              }}
              value={android_app}
            />
          </View>
          <View style={[styles.ViewStyle2, {flexDirection: 'column'}]}>
            <Text style={[styles.TextStyle, {width: SCREEN_WIDTH - 60}]}>
              Select Skills Below
            </Text>
            <MultiSelect
              hideTags
              items={items}
              uniqueKey="id"
              // ref={(component) => { this.multiSelect = component }}
              onSelectedItemsChange={onSelectedItemsChange}
              selectedItems={selectedItems}
              // styleMainWrapper={{backgroundColor:colors.primary,width:SCREEN_WIDTH-60}}
              styleDropdownMenu={{
                backgroundColor: colors.red,
                borderColor: colors.primary,
                width: SCREEN_WIDTH - 60,
                marginLeft: 19,
                borderWidth: 1,
              }}
              styleDropdownMenuSubsection={{
                backgroundColor: colors.background2,
                borderColor: colors.primary,
                paddingHorizontal: 2,
                width: SCREEN_WIDTH - 160,
              }}
              styleListContainer={{
                backgroundColor: colors.background2,
                height: 150,
              }}
              selectText="Selected Skills"
              searchInputPlaceholderText="Search Skills..."
              onChangeInput={text => console.log(text)}
              altFontFamily="ProximaNova-Light"
              tagRemoveIconColor="#CCC"
              tagBorderColor="#CCC"
              fixedHeight={true}
              tagTextColor="#CCC"
              selectedItemTextColor={colors.primary}
              selectedItemIconColor={colors.primary}
              itemTextColor={colors.white}
              displayKey="name"
              searchInputStyle={{color: colors.black}}
              submitButtonColor={colors.primary}
              submitButtonText="Submit"
              style={{backgroundColor: colors.background2}}
            />
            <View
              style={{
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {/* <Dropdown
                  style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={ProjectCategoryData}
                  search
                  maxHeight={300}
                  labelField="project_name"
                  valueField="id"
                  placeholder={!isFocus ? 'Select Skill' : '...'}
                  searchPlaceholder="Search..."
                  value={project_id}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={item => {
                    setProject_id(item.id);
                    setIsFocus(false);
                  }}
                /> */}
            </View>
          </View>
          <View style={[styles.ViewStyle2, {flexDirection: 'column'}]}>
            <Text style={[styles.TextStyle, {width: SCREEN_WIDTH - 60}]}>
              About me
            </Text>
            <TextInput
              // autoFocus={true}
              selectionColor={colors.primary}
              placeholderTextColor={colors.white}
              numberOfLines={5}
              multiline={true}
              style={[styles.TextInputStyle, {width: SCREEN_WIDTH - 40}]}
              onChangeText={text => {
                setAbout_me(text);
              }}
              value={about_me}
            />
          </View>

          <View
            style={{
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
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
                  // onPress={onPressLogin}
                >
                  <TextBox
                    style={{color: '#fff', fontWeight: 'bold', fontSize: 14}}>
                    CONFIRM
                  </TextBox>
                </TouchableOpacity>
              )}
            </LinearGradient>
          </View>
          <View style={{height: 50}}></View>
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
  TextInputStyle: {
    marginHorizontal: spacing(20),
    marginVertical: spacing(3),
    paddingVertical: spacing(5),
    paddingHorizontal: spacing(20),
    borderRadius: spacing(5),
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.primary,
    color: colors.white,
    width: (10 * SCREEN_WIDTH) / 10 - 60,
  },
  container: {
    backgroundColor: colors.white,
    // padding: 16,
  },
  dropdown: {
    // height: 50,
    borderColor: colors.primary,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    width: SCREEN_WIDTH - 60,
    // alignSelf:'center',
    // justifyContent:'center',
    marginLeft: -20,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: colors.white,
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
    color: colors.white,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: colors.white,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    // backgroundColor:colors.background2,
    // color:colors.white,
    // borderColor:colors.primary
  },
});
