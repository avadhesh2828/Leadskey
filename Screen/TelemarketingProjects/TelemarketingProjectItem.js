import React, { useEffect, useState } from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  colors,
  fontSize,
  SCREEN_WIDTH,
  spacing,
  statusColor,
} from '../../constants/appStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextBox from '../../Components/textBox';
import GradientButton from '../../Components/button/gradientButton';
import Loader from '../../Components/loader';
import PacksDialog from '../../Components/packsDialog';
import ConfirmationDialog from '../../Components/confirmationDialog';
import { projectsPriceList, reprojectsPriceList } from '../../api/auth';
import { useUserInfo } from '../../contexts/userInfo';
import getAppConfig from '../../config/appconfig';

export default function TelemarketingProjectItem(props) {
  const { onPress, } = props;
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const { user } = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const item = props?.item;
  const refetchData = props?.refetchData;
  const pr_id = item?.id;
  const cat_id = item?.category_id;
  const isRealEstate = item?.isRealEstate;
  const [isLoading, setLoading] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [showDialog2, setShowDialog2] = useState(false);
  const [message, setMessage] = useState('');
  const [confirmText, setConfirmText] = useState('OK');
  const [cancelText, setCancelText] = useState('Cancel');
  const [pay_type, setPay_type] = useState(1);

  console.log('refetchData', refetchData);
  const [loadingPacks, setLoadingPacks] = useState(false);
  const [packs, setPacks] = useState([]);

  const onGetPacks = () => {
    setLoadingPacks(true);
    console.log('data are ', phone, mpin, pr_id, isRealEstate);
    if (isRealEstate === true) {
      reprojectsPriceList(phone, mpin, pr_id, pay_type)
        .then(data => {
          if (data.status === true) {
            console.log('packs value is ', data.responseData?.packages);
            setPacks(data.responseData?.packages);
          }
        })
        .catch(er => {
          console.log(er);
        })
        .finally(() => {
          setLoadingPacks(false);
        });
    } else {
      projectsPriceList(phone, mpin, pr_id, pay_type)
        .then(data => {
          if (data.status === true) {
            console.log('packs value is ', data.responseData?.packages);
            setPacks(data.responseData?.packages);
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
    <TouchableOpacity
      onPress={() => onPress(item?.id)}
      style={{
        borderRadius: 10,
        backgroundColor: colors.background2,
        marginVertical: 7,
        width: SCREEN_WIDTH - 20,
        paddingRight: 15,
        elevation: 5,
        marginHorizontal: 10,
        padding: 10,
      }}>
      <View style={{ width: '100%', flexDirection: 'row' }}>
        <View
          style={{
            marginRight: 15,
            borderTopLeftRadius: 10,
          }}>
          <Image
            style={{
              height: 110,
              width: 100,
            }}
            source={{
              uri: item?.image1
                ? `${siteBaseUrl}/public/image1/${item?.image1}`
                : `${siteBaseUrl}/public/assets/img/project.jpg`,
            }}
          />
        </View>
        <View style={{ flex: 1, paddingTop: 0 }}>
          <View
            style={{
              // backgroundColor: colors.primary,
              paddingHorizontal: 10,
              paddingVertical: 3,
              justifyContent: 'center',
              alignItems: 'center',
              position: 'absolute',
              right: -15,
              zIndex: 1000,
            }}>
            {/* Need to set status here  1 <==>2*/}
          </View>
          <Text
            style={{
              color: colors.white,
              fontSize: 16,
              fontWeight: 'bold',
              marginTop: 10,
            }}>
            {item?.project_name}
          </Text>
          <Text style={{ color: colors.borderGray, fontSize: 14 }}>
            {item?.company_name}
          </Text>

          {/* <Text style={{color: colors.borderGray, fontSize: 14, marginTop: 10}}>
            HMDA & RERA APPROVED LUXURIOUS GATED COMMUNITY FLAT @ BACHUPALLY 5.6
            ACRE...
          </Text> */}
        </View>
      </View>
      <View
        style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 20 }}>
        <View style={{ flex: 1 }}>
          {!props.isCallerDedicated && <Text
            style={{
              color: colors.primary,
              fontSize: 16,
              fontWeight: 'bold',
              marginTop: 10,
            }}>
            Budget: ₹ {item?.tele_budget}
          </Text>}
          <Text
            style={{
              color: colors.primary,
              fontSize: 16,
              fontWeight: 'bold',
              marginTop: 10,
            }}>
            Telecaller: assigned
          </Text>
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginTop: 20,
        }}>
        {item.status === 0 || item.status === 3 || item.status === 4 ? (
          <TextBox
            style={{
              fontSize: spacing(18),
              fontWeight: 'bold',
              color: statusColor[Number(item?.status)],
            }}>
            {item.status === 0
              ? 'Under Verification'
              : item.status === 1
                ? 'Published'
                : item.status === 2
                  ? 'Approved'
                  : item.status === 3
                    ? 'Waiting to be published'
                    : item.status === 4
                      ? 'Cancelled'
                      : null}
          </TextBox>
        ) : (
          <>
            {!props.isCallerDedicated && <GradientButton
              onPress={() => {
                if (item.status === 1 && item.paid_amount === 0) {
                  // Upgrade subscription button funcality
                  setPay_type(1);
                  setMessage('To add Budget \n Need to upgrade package');
                  setCancelText('Not now');
                  setConfirmText('Upgrade');
                  setShowDialog2(true);
                } else if (item.status === 2) {
                  // Publish button funcality
                  setPay_type(1);
                  setMessage('To add Budget \n Need to Publish Project');
                  setCancelText('Not now');
                  setConfirmText('Publish');
                  setShowDialog2(true);
                } else if (item.status === 9) {
                  // Renew button funcality
                  setPay_type(9);
                  setMessage('To add Budget \n Need to Renew Project');
                  setCancelText('Not now');
                  setConfirmText('Renew');
                  setShowDialog2(true);
                } else {
                  props.navigation.navigate('TelemarketingBudget', {
                    item,
                    refetchData,
                  });
                }

              }}
              style={{ alignItems: 'center' }}>
              <Ionicons name="add" size={spacing(18)} color={colors.primary} />
              <Text style={{ color: colors.primary, fontWeight: 'bold' }}>
                {' '}
                Budget
              </Text>
            </GradientButton>}
            <GradientButton
              onPress={() => {
                console.log('Item1232332', item);
                if (props.isCallerDedicated) {
                  onPress()
                }
                else {
                  if (item.status === 1 && item.paid_amount === 0) {
                    // Upgrade subscription button funcality
                    setPay_type(1);
                    setMessage('To assign Telecaller \n Need to upgrade package');
                    setCancelText('Not now');
                    setConfirmText('Upgrade');
                    setShowDialog2(true);
                  } else if (item.status === 2) {
                    // Publish button funcality
                    setPay_type(1);
                    setMessage('To assign Telecaller \n Need to Publish Project');
                    setCancelText('Not now');
                    setConfirmText('Publish');
                    setShowDialog2(true);
                  } else if (item.status === 9) {
                    // Renew button funcality
                    setPay_type(9);
                    setMessage('To assign Telecaller \n Need to Renew Project');
                    setCancelText('Not now');
                    setConfirmText('Renew');
                    setShowDialog2(true);
                  } else if (
                    item?.status === 1 &&
                    item?.paid_amount > 0 &&
                    item?.tele_budget === 0
                  ) {
                    setMessage('To assign Telecaller \n Need to add Budget');
                    setCancelText('Not now');
                    setConfirmText('Add Budget');
                    setShowDialog2(true);
                  } else if (item?.tele_budget === 0) {
                    setMessage('To assign Telecaller \n Need to add Budget');
                    setCancelText('Not now');
                    setConfirmText('Add Budget');
                    setShowDialog2(true);
                  } else {
                    //popup open for shift(if budget is added)
                    props.navigation.navigate('TelecallerAssignProject', { item });
                  }
                }
              }}
              style={{ alignItems: 'center', alignSelf: 'flex-end' }}>
              <Ionicons name="add" size={spacing(18)} color={colors.primary} />
              <Text style={{ color: colors.primary, fontWeight: 'bold' }}>
                {' '}
                Telecaller
              </Text>
            </GradientButton>
          </>
        )}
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
      <ConfirmationDialog
        visible={showDialog2}
        confirmText={confirmText}
        cancelText={cancelText}
        // hideCancel={true}
        onRequestClose={() => setShowDialog2(false)}
        title={message}
        // "Are you sure to reject this telecaller "
        onConfirm={() => {
          setShowDialog2(false);
          if (
            item?.status === 1 &&
            item?.paid_amount > 0 &&
            item?.tele_budget === 0
          ) {
            props.navigation.navigate('TelemarketingBudget', {
              item,
              refetchData,
            });
          } else {
            setShowDialog(true);
          }
        }}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({});
