import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import styles from './styles';
import PropTypes from 'prop-types';
import PopupView from '../popup';
import Button from '../button';
import {colors, fontSizes, spacing} from '../../constants/appStyles';
import TextBox from '../textBox';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ProjectDetailsDialog = props => {
  const item = props?.item;
  console.log('ProjectDetailsDialog', props?.item);
  return (
    <PopupView
      onRequestClose={props.onRequestClose}
      visible={props.visible}
      cardStyle={styles.cardStyle}>
      <View style={{padding: spacing(5)}}>
        <View
          style={{
            // backgroundColor: 'red',
            width: '100%',
            flexDirection: 'row',
          }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              // backgroundColor: 'blue',
              // width: '80%',
              flex: 1,
            }}>
            <TextBox
              style={{
                textAlign: 'center',
                fontSize: fontSizes.body1,
                color: colors.white,
              }}
              type="body1">
              Project Details
            </TextBox>
          </View>
          <View style={{justifyContent: 'flex-end', alignItems: 'flex-end'}}>
            <TouchableOpacity onPress={props.onConfirm || props.onRequestClose}>
              <Ionicons
                color={colors.primary}
                name="close-circle-outline"
                size={30}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View
        style={{
          margin: spacing(5),
          padding: spacing(10),
          backgroundColor: colors.background,
        }}>
        {/* <TextBox
          style={{
            textAlign: 'center',
            fontSize: fontSizes.body1,
            marginBottom: spacing(20),
            color: colors.white,
          }}
          type="body1">
          Project Details
        </TextBox> */}
        <View style={{justifyContent: 'center', alignItems: 'flex-start'}}>
          <TextBox
            style={{
              color: colors.white,
              fontSize: fontSizes.caption,
              paddingLeft: spacing(5),
            }}>
            Project Name : {'  '}
            {item?.project_name}
          </TextBox>
          <TextBox
            style={{
              color: colors.white,
              fontSize: fontSizes.caption,
              paddingLeft: spacing(5),
            }}>
            Project Type : {'  '}
            {item?.project_type === 're' ? 'Real Estate' : 'projects'}
          </TextBox>
          <TextBox
            style={{
              color: colors.white,
              fontSize: fontSizes.caption,
              paddingLeft: spacing(5),
            }}>
            Company Name : {'  '}
            {item?.company_name}
          </TextBox>
          <TextBox
            style={{
              color: colors.white,
              fontSize: fontSizes.caption,
              paddingLeft: spacing(5),
            }}>
            Location : {'  '}
            {(item?.city_name, item?.state_name)}
          </TextBox>
        </View>
      </View>
    </PopupView>
  );
};
ProjectDetailsDialog.defaultProps = {
  cancelText: 'Cancel',
  confirmText: 'Yes',
  onRequestClose: () => {},
  onConfirm: () => {},
  loading: false,
  hideCancel: false,
};

ProjectDetailsDialog.propTypes = {
  cancelText: PropTypes.string,
  confirmText: PropTypes.string,
  onRequestClose: PropTypes.func,
  onConfirm: PropTypes.func,
  onCancel: PropTypes.func,
  loading: PropTypes.bool,
  title: PropTypes.string,
  hideCancel: PropTypes.bool,
};

export default ProjectDetailsDialog;
