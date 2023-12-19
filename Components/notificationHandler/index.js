import React, {Component} from 'react';
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import {isIos} from '../../constants/appStyles';
import UserInfoContext from '../../contexts/userInfo';
import {Alert} from 'react-native';
class NotificationHandler extends Component {
  static contextType = UserInfoContext;

  onOpenNotification = (notification = {}) => {
    const {data = {}} = notification;
    if (data.redirect_to) {
    }
  };

  componentDidMount() {
    if (isIos) {
      this.requestUserPermission(this.getToken);
    } else {
      this.getToken();
    }

    PushNotification.configure({
      onNotification: notification => {
        console.log('NotificationHandler onNotification', notification);
        if (!notification.userInteraction) {
          this.showLocalNotification(notification);
        } else {
          this.onOpenNotification(notification);
        }
        if (isIos) {
          notification.finish(PushNotificationIOS.FetchResult.NoData);
        }
      },
    });
    this.getInitialNotification();

    this.onMessageListener = messaging().onMessage(async remoteMessage => {
      console.log('PushNotification received foreground', remoteMessage);
      this.showLocalNotification(remoteMessage);
    });

    this.onOpenListener = messaging().onNotificationOpenedApp(notification => {
      console.log('onNotificationOpenedApp', notification);
      this.onOpenNotification(notification);
    });
  }

  getToken = () => {
    messaging()
      .getToken()
      .then(token => {
        console.log('PushNotification token', token, this.context);
        this.context.setFacmToken(token);
        // Notifications.setFcmToken(token);
        //token should send to server
      })
      .catch(err => {
        console.log('PushNotification catch', err);
      });
  };

  requestUserPermission = async callback => {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
      callback();
    }
  };

  showLocalNotification = remoteMessage => {
    const {notification = {}} = remoteMessage;
    PushNotification.createChannel({
      channelId: 'default_channel_id',
      channelName: 'Default Channel',
    });

    PushNotification.localNotification({
      channelId: 'default_channel_id',
      largeIcon: 'ic_launcher',
      smallIcon: 'ic_notification',
      vibration: 300,
      priority: 'high',
      title: notification.title,
      message: notification.body,
      userInfo: {...remoteMessage.data},
    });
  };

  getInitialNotification = () => {
    // When app opened from closed state
    messaging()
      .getInitialNotification()
      .then(notification => {
        this.onOpenNotification(notification);
      });
  };

  componentWillUnmount() {
    this.onMessageListener();
    this.onOpenListener();
  }

  render() {
    return false;
  }
}

export default NotificationHandler;
