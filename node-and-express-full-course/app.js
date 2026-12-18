import lodash from 'lodash';
const myArr = [1,[2,[3,[4,[5]]]]];
const newArr = lodash.flattenDeep(myArr);
console.log(newArr);