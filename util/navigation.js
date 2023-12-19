import { NavigationActions, StackActions } from "react-navigation";

export default  function onPressTabNavigation(navigation,screenName) {
    navigation.dispatch(
      StackActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({routeName: screenName})],
      }),
    );
  }