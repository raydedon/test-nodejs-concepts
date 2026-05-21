import moment from 'moment';


console.info(moment('2024-07-04 11:23:02.700000'));
console.info(moment().utc());

console.info(moment().utc().isAfter(moment('2024-07-04 11:23:02.700000')));




