import {spacing} from './appStyles';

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
