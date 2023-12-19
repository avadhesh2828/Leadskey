const timeFormat = props => {
  return typeof props == 'object'
    ? (Number(props.getHours()) === 0 || Number(props.getHours()) === 12
        ? '12'
        : Number(props.getHours()) < 12
        ? props.getHours()
        : Number(props.getHours()) - 12) +
        ':' +
        (Number(props.getMinutes()) < 10
          ? '0' + props.getMinutes()
          : props.getMinutes()) +
        ' ' +
        (Number(props.getHours()) <= 12 ? 'AM' : 'PM')
    : '';
};
export default timeFormat;
