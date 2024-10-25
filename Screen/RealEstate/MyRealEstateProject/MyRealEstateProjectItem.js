import React, {useEffect, useState} from 'react';
import {View, Image, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Loader from '../../../Components/loader';
import TextBox from '../../../Components/textBox';
import {
  colors,
  fontSize,
  SCREEN_WIDTH,
  spacing,
} from '../../../constants/appStyles';
import {
  getProjectSubscriptionPacks,
  getReSubscriptionPacks,
} from '../../../api/auth';
import PacksDialog from '../../../Components/packsDialog';
import GradientButton from '../../../Components/button/gradientButton';
import {useUserInfo} from '../../../contexts/userInfo';
import getAppConfig from '../../../config/appconfig';
import FastImage from 'react-native-fast-image';

export default function MyRealEstateProjectItem(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const item = props.item;
  const pr_id = item?.id;
  const cat_id = item?.category_id;
  const isRealEstate = item?.isRealEstate;
  const [isLoading, setLoading] = useState(false);
  const [showDialog, setShowDialog] = React.useState(false);
  const [loadingPacks, setLoadingPacks] = useState(false);
  const [packs, setPacks] = useState([]);
  const [pay_type, setPay_type] = useState(1);

  const onGetPacks = () => {
    setLoadingPacks(true);
    console.log('data are ', phone, mpin, pr_id, isRealEstate);
    if (isRealEstate === false) {
      getProjectSubscriptionPacks(phone, mpin, pr_id, cat_id, pay_type)
        .then(data => {
          if (data.status === true) {
            console.log('packs value is ', data.responseData?.Packages);
            setPacks(data.responseData?.Packages);
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          setLoadingPacks(false);
        });
    }
  };

  useEffect(() => {
    if (showDialog === true) {
      onGetPacks();
    }
  }, [showDialog]);

  return (
    <View
      style={{
        borderRadius: 10,
        backgroundColor: colors.background2,
        marginVertical: 7,
        width: '80%',
        paddingRight: 15,
        elevation: 5,
        marginHorizontal: 10,
        padding: 10,
        // flexDirection: 'row',
      }}>
      <View style={{width: '100%', flexDirection: 'row'}}>
        <View
          style={{
            // height: 100,
            // width: 100,
            marginRight: 15,
            borderTopLeftRadius: 10,
          }}>
          <FastImage
            style={{
              height: 110,
              width: 100,
              // borderTopLeftRadius: 10,
              // borderBottomLeftRadius: 10,
            }}
            // source={require('../../../assets/realestate/image.jpg')}
            resizeMode={FastImage.resizeMode.contain}
            source={{
              uri: item?.image1
                ? `${siteBaseUrl}/public/image1/${item?.image1}`
                : `${siteBaseUrl}/public/assets/img/project.jpg`,
              cache: FastImage.cacheControl.web,
            }}
          />
        </View>
        <View style={{flex: 1, paddingTop: 0}}>
          <Text
            style={{
              color: colors.white,
              fontSize: 16,
              fontWeight: 'bold',
              marginTop: 5,
            }}>
            {item.project_name}
          </Text>
          <Text
            numberOfLines={3}
            style={{
              color: colors.borderGray,
              fontSize: 14,
              marginTop: 5,
              fontWeight: 'bold',
            }}>
            {item.company_name}
            {'\n'}
            {item.property_type}
          </Text>

          <Text style={{color: colors.borderGray, fontSize: 14, marginTop: 5}}>
            Location : {'\t'}
            {item.city_name} , {item.state_name}
          </Text>
        </View>
        <View style={{marginTop: 10, marginBottom: 5}}>
          {isLoading ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
                paddingVertical: spacing(8),
                paddingHorizontal: spacing(8),
              }}>
              <Loader />
            </View>
          ) : item.status === 0 ||
            item.status === 1 ||
            item.status === 3 ||
            item.status === 4 ? (
            <TextBox
              style={{
                fontSize: spacing(18),
                fontWeight: 'bold',
                color:
                  item.status === 0
                    ? '#23c6c8'
                    : item.status === 1
                    ? '#1ab394'
                    : item.status === 2
                    ? '#f8ac59'
                    : item.status === 3
                    ? '#1c84c6'
                    : item.status === 4
                    ? '#f00'
                    : '#f0f',
              }}>
              {item.status === 0
                ? 'Under \nVerification'
                : item.status === 1
                ? 'Published'
                : item.status === 2
                ? 'Approved'
                : item.status === 3
                ? 'Waiting to \nbe published'
                : item.status === 4
                ? 'Cancelled'
                : null}
            </TextBox>
          ) : item.status === 2 ? (
            <GradientButton
              onPress={() => {
                setPay_type(1);
                setShowDialog(true);
              }}>
              <TextBox
                style={{
                  fontSize: fontSize(14),
                  fontWeight: 'bold',
                  color: 'white',
                  // padding: 10,
                }}>
                Publish
              </TextBox>
            </GradientButton>
          ) : item.status === 9 ? (
            <GradientButton
              onPress={() => {
                setPay_type(9);
                setShowDialog(true);
              }}>
              <TextBox
                style={{
                  fontSize: fontSize(14),
                  fontWeight: 'bold',
                  color: 'white',
                  // padding: 10,
                }}>
                Renew
              </TextBox>
            </GradientButton>
          ) : null}
        </View>
      </View>
      <PacksDialog
        visible={showDialog}
        onRequestClose={() => setShowDialog(false)}
        confirmText="Close"
        hideCancel={true}
        title={'Select Package'}
        refetchData={props.refetchData}
        pr_id={pr_id}
        cat_id={cat_id}
        loadingPacks={loadingPacks}
        packs={packs}
        pay_type={pay_type}
        isRealEstate={isRealEstate}
        // setShowDialog={setShowDialog}
        onConfirm={() => {
          setShowDialog(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
