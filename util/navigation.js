import {NavigationActions, StackActions} from 'react-navigation';

export default function onPressTabNavigation(navigation, screenName, payload) {
  navigation.dispatch(
    StackActions.reset({
      index: 0,
      actions: [
        NavigationActions.navigate({routeName: screenName, params: payload}),
      ],
    }),
  );
}
