import React, {useEffect, useState, useCallback} from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  PermissionsAndroid,
  Image,
} from 'react-native';
import {colors, spacing} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from '../../Components/textBox';
import Loader from '../../Components/loader';
import {useUserInfo} from '../../contexts/userInfo';
import NoDataCard from '../../Components/NoDataCard';
import Contacts from 'react-native-contacts';
import SearchInput from '../../Components/SearchInput';

export default function Contact(props) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterList, setFilterList] = useState([]);
  const [search, setSearch] = useState('');
  const {onSelectContact, onRequestClose} = props.navigation.state.params;
  const {user} = useUserInfo();

  const cleanMobileNumber = useCallback(number => {
    return number?.replace(/^(\+91|0)/, '')?.replace(/\D/g, '');
  }, []);

  const filterContact = useCallback(() => {
    const filtered = data?.filter(user =>
      cleanMobileNumber(user?.phoneNumbers?.[0]?.number)?.includes(search),
    );
    setFilterList(filtered);
  }, [search, data, cleanMobileNumber]);

  useEffect(() => {
    filterContact();
  }, [search, filterContact]);

  const checkPermissionContacts = useCallback(async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        {
          title: 'Contacts',
          message: 'This app would like to view your contacts.',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        loadContacts();
      } else {
        console.log('Contacts permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  }, []);

  const loadContacts = useCallback(() => {
    setLoading(true);
    Contacts.getAll()
      .then(contacts => {
        setData(contacts);
        setFilterList(contacts);
        setLoading(false);
      })
      .catch(error => {
        console.log('error', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    checkPermissionContacts();
  }, [checkPermissionContacts]);

  const renderRow = useCallback(
    ({item}) => (
      <TouchableOpacity
        style={styles.row}
        onPress={() => {
          props?.navigation.goBack();
          onSelectContact(item?.phoneNumbers?.[0]?.number);
        }}>
        <Image
          source={require('../../assets/icon_images/userProfile.png')}
          style={styles.userImage}
        />
        <View style={styles.contactDetails}>
          <TextBox style={styles.textStyle}>{item?.displayName}</TextBox>
          <TextBox style={styles.textStyle}>
            {cleanMobileNumber(item?.phoneNumbers?.[0]?.number)}
          </TextBox>
        </View>
      </TouchableOpacity>
    ),
    [onSelectContact, cleanMobileNumber],
  );

  return (
    <View style={styles.container}>
      {loading && <Loader />}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => {
              props?.navigation.goBack();
              onRequestClose();
            }}>
            <Ionicons
              name="chevron-back-outline"
              size={30}
              color={colors.white}
            />
          </TouchableOpacity>
          <Text style={styles.headerText}>{`Contacts`}</Text>
        </View>
      </View>
      <SearchInput value={search} onChangeText={text => setSearch(text)} />
      {filterList.length > 0 ? (
        <FlatList
          data={filterList}
          keyExtractor={item => item.id}
          renderItem={renderRow}
          style={styles.list}
        />
      ) : (
        <NoDataCard title={'No Contacts Found'} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: colors.background,
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing(10),
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  headerText: {
    fontSize: 18,
    color: colors.white,
    fontWeight: '600',
    textAlign: 'center',
    marginLeft: spacing(10),
    marginTop: spacing(3),
  },
  userImage: {
    width: spacing(35),
    height: spacing(35),
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.background,
  },
  contactDetails: {
    flex: 2,
    borderBottomWidth: 0.75,
    borderBottomColor: colors.gray,
    paddingVertical: spacing(10),
    marginLeft: spacing(10),
  },
  textStyle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  list: {
    paddingBottom: spacing(50),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(20),
    paddingVertical: spacing(10),
  },
});
