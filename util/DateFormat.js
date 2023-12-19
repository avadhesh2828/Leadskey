const dateFormat = props => {
  return typeof props == 'object'
    ? props.getDate() +
        '/' +
        Number(props.getMonth() + 1) +
        '/' +
        props.getFullYear()
    : '';
};
export default dateFormat;

export const dateFormatDDMMYYYY = props => {
  return typeof props == 'object'
    ? (Number(props.getDate()) < 10 ? '0' + props.getDate() : props.getDate()) +
        '/' +
        (Number(props.getMonth() + 1) < 10
          ? '0' + Number(props.getMonth() + 1)
          : Number(props.getMonth() + 1)) +
        '/' +
        props.getFullYear()
    : '';
};

export const dateFormatDDMMYYYYDash = props => {
  return typeof props == 'object'
    ? (Number(props.getDate()) < 10 ? '0' + props.getDate() : props.getDate()) +
        '-' +
        (Number(props.getMonth() + 1) < 10
          ? '0' + Number(props.getMonth() + 1)
          : Number(props.getMonth() + 1)) +
        '-' +
        props.getFullYear()
    : '';
};

export const dateFormatYYYYMMDD = props => {
  return typeof props == 'object'
    ? props.getFullYear() +
        '/' +
        (Number(props.getMonth() + 1) < 10
          ? '0' + Number(props.getMonth() + 1)
          : Number(props.getMonth() + 1)) +
        '/' +
        (Number(props.getDate()) < 10 ? '0' + props.getDate() : props.getDate())
    : '';
};
