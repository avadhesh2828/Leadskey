const DateTimeFormat = props => {
  const data = () => {
    let date = props?.split(' ')[0];
    let DD = date?.split('-')[2];
    let MM = date?.split('-')[1];
    let YYYY = date?.split('-')[0];
    let DDMMYYYY = DD + '-' + MM + '-' + YYYY;
    let time = props?.split('T')[1];
    let HHMMSS = time?.split('.')[0];
    let datetime = DDMMYYYY + '  &  ' + HHMMSS;
    return datetime;
  };
  return typeof props == 'string' ? data() : '';
};
export default DateTimeFormat;
