import React, {useEffect, useState, useRef} from 'react';
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Linking,
  Image,
} from 'react-native';
import Loader from '../../Components/loader';
import TextBox from '../../Components/textBox';
import {useUserInfo} from '../../contexts/userInfo';
import {getProjectSubscriptionPacks} from '../../api/auth';
import {colors, spacing, fontSizes, fontSize} from '../../constants/appStyles';
import Card from '../../Components/card';
import Toast from 'react-native-toast-message';
import {v4 as uuidv4} from 'uuid';
import ConfirmationDialog from '../../Components/confirmationDialog';
import GradientButton from '../../Components/button/gradientButton';
import PacksDialog from '../../Components/packsDialog';
import getAppConfig from '../../config/appconfig';

export default function MyProjectElement(props) {
  const siteBaseUrl = getAppConfig().siteBaseUrl;
  const item = props.item;
  const razorpayRef = useRef();
  const {user} = useUserInfo();
  const phone = user?.mobile;
  const mpin = user?.mpin;
  const inv_id = user?.inv_id;
  const amount = item?.proc_fee;
  // const amount="0";
  const pr_id = item?.id;
  const cat_id = item?.category_id;
  const isRealEstate = item?.isRealEstate;
  const [transactionId, setTransactionId] = useState('Tr-' + uuidv4());
  const [isLoading, setLoading] = useState(false);

  const [showDialog, setShowDialog] = React.useState(false);
  const [showDialog2, setShowDialog2] = useState(false);
  const [dialogMsg, setDialogMsg] = useState('');

  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [data, setData] = useState([]);
  const [isSubmit, setIsSubmit] = useState(false);
  const [loadingPacks, setLoadingPacks] = useState(false);
  const [packs, setPacks] = useState([]);
  const [pay_type, setPay_type] = useState(1);

  const payment_id = '';
  const order_id = '';

  function onItemPress(item) {
    console.log('item props from myProjectElement to project details ', item);
    props.navigation.navigate('ProjectDetails', {item});
  }

  // here fetch get-project-subscription-packs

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
        flexDirection: 'row',
        borderRadius: 10,
        backgroundColor: colors.background2,
        marginHorizontal: spacing(10),
        marginVertical: spacing(7),
        width: 'auto',
        paddingRight: spacing(40),
        alignItems: 'center',
        elevation: 5,
      }}>
      <View
        style={{
          // flex: 1,
          margin: spacing(10),
          alignItems: 'flex-start',
        }}>
        <View
          style={{
            borderRadius: 20,
            height: 40,
            width: 40,
            overflow: 'hidden',
            elevation: 5,
            justifyContent: 'center',
            alignItems: 'center',
            // marginRight: 20,
            backgroundColor: 'white',
          }}>
          <Image
            style={{width: 50, height: 50, resizeMode: 'cover'}}
            source={{
              uri: `${siteBaseUrl}/public/logos/${item.project_logo}`,
            }}
          />
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          margin: spacing(10),
          paddingRight: spacing(15),
        }}>
        <View
          style={{
            flex: 1,
            padding: spacing(5),
            alignItems: 'flex-start',
          }}>
          <TextBox
            style={{fontSize: 12, paddingRight: 15, color: colors.white}}>
            {item.project_name}
          </TextBox>
        </View>
        <View
          style={{
            flex: 1,
            padding: spacing(5),
            alignItems: 'flex-start',
          }}>
          <TextBox
            style={{fontSize: 12, paddingRight: 15, color: colors.white}}>
            {item.category_name}
          </TextBox>
        </View>

        <View
          style={{
            flex: 1,
            margin: spacing(10),
            alignItems: 'center',
          }}>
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
          ) : item.status === 0 || item.status === 3 || item.status === 4 ? (
            <TextBox
              style={{
                fontSize: spacing(16),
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
                setDialogMsg('need to publish .');
                setPay_type(1);
                setShowDialog(true);
              }}
              style={{alignItems: 'center', justifyContent: 'center'}}>
              <TextBox
                style={{
                  fontSize: fontSize(10),
                  fontWeight: 'bold',
                  color: 'white',
                  // padding: 10,
                }}>
                Publish
              </TextBox>
            </GradientButton>
          ) : item.status === 1 ? (
            <GradientButton
              onPress={() => onItemPress(item)}
              style={{alignItems: 'center', justifyContent: 'center'}}>
              <TextBox
                style={{
                  fontSize: fontSize(10),
                  fontWeight: 'bold',
                  color: 'white',
                  // padding: 10,
                }}>
                {' '}
                View{' '}
              </TextBox>
            </GradientButton>
          ) : item.status === 9 ? (
            <GradientButton
              //Write renew apis here
              onPress={() => {
                setDialogMsg('need to Renew .');
                setPay_type(9);
                setShowDialog(true);
              }}
              style={{alignItems: 'center', justifyContent: 'center'}}>
              <TextBox
                style={{
                  fontSize: fontSize(10),
                  fontWeight: 'bold',
                  color: 'white',
                  // padding: 10,
                }}>
                {' '}
                Renew{' '}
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
      {/* <ConfirmationDialog
        visible={showDialog2}
        onRequestClose={() => setShowDialog2(false)}
        confirmText="Pay now"
        hideCancel={true}
        title={dialogMsg}
        onConfirm={() => {
          setShowDialog(true);
          setShowDialog2(false);
          // onAddFund is done in packsDialogNeedTelecalle we need only zero payment here
          // onAddFund();
        }}
      /> */}
    </View>
  );
}
