import {colors, spacing} from './appStyles';

export const HORIZONTAL_SPACE = spacing(10);
export const SUBSCRIBED = 'subscribed';

export const BUTTON_TYPES = {
  PRIMARY: 'primary',
  OUTLINED: 'outlined',
};

export const STATUS = {
  0: false,
  1: true,
};

export const STATUS_NUMBER = {
  false: 0,
  true: 1,
};

export const REGEX = {
  EMAIL: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
  NUMBERS: /[^0-9]/g,
  ALPHABETS: /[^a-zA-Z ]+/g,
};

export const INPUT_TYPES = {
  NUMBER: 'number',
  TEXT: 'text',
};

export const LUNCH_BOX_TYPES = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
};

export const LUNCH_BOX_TYPES_IDS = {
  1: LUNCH_BOX_TYPES.breakfast,
  2: LUNCH_BOX_TYPES.lunch,
  3: LUNCH_BOX_TYPES.dinner,
};

export const LUNCH_BOX_TYPES2 = {
  chinese: 'Chinese',
  south_indian: 'South Indian',
  north_indian: 'North Indian',
};

export const LUNCH_BOX_TYPES2_IDS = {
  1: LUNCH_BOX_TYPES2.south_indian,
  2: LUNCH_BOX_TYPES2.north_indian,
  3: LUNCH_BOX_TYPES2.chinese,
};

export const ERROR_MESSAGES = {
  ADD_BANK_ERROR: 'ERROR_ADD_BANK_DETAILS',
};

export const STORE_URLS = {
  android: 'https://play.google.com/store/apps/details?id=',
  ios: '',
};

export const PAYMENT_MODES = {
  PRODUCT_PURCHASE: 'Product Purchase',
  WALLET_LOADED: 'Wallet Loaded',
  SUBSCRIPTION_FEE: 'Subscription Fee',
};
export const ORDER_TYPES = {
  NORMAL: 'Normal',
  SCHEDULED: 'Scheduled',
};

export const WEEK_DAYS = {
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
  0: 'Sunday',
};

export const REQUEST_OPTIONS = [
  {
    name: 'Request',
    value: 1,
  },
  {
    name: 'Download',
    value: 2,
  },
  {
    name: 'Book Now',
    value: 3,
  },
  {
    name: 'Sign Up',
    value: 4,
  },
];

export const statusList = [
  {
    lable: 'Under Verification',
    value: 0,
    textcolor: colors.gray,
  },
  {
    lable: 'Published',
    value: 1,
    textcolor: colors.white,
  },
  {
    lable: 'Approved',
    value: 2,
    textcolor: colors.green,
  },
  {
    lable: 'Renew',
    value: 9,
    textcolor: colors.red,
  },
];

export const screenDropdownList = [
  {
    lable: 'Introdcution Screen',
    value: 1,
  },
  {
    lable: 'Login Screen',
    value: 2,
  },
  {
    lable: 'Register Screen',
    value: 3,
  },
  {
    lable: 'MPIN Screen',
    value: 4,
  },
  {
    lable: 'Home Screen-2',
    value: 5,
  },
  {
    lable: 'Home Screen-1',
    value: 6,
  },
  {
    lable: 'Property Showcase',
    value: 7,
  },
  {
    lable: 'Agents Showcase',
    value: 8,
  },
  {
    lable: 'Services Screen',
    value: 9,
  },
  {
    lable: 'Products screen',
    value: 10,
  },
  {
    lable: 'Share Earn Properties Screen',
    value: 11,
  },
  {
    lable: 'Share Earn Products Screen',
    value: 12,
  },
  {
    lable: 'Share Earn Serives Screen',
    value: 13,
  },
];
