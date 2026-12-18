// MODULES


const names = require('./04-names.js');
const altSyn = require('./06-alternative-export.js');

const sayHi = require('./05-utils.js');


require('./07-mind-grenade.js')

// const john = 'john';
// const peter = 'peter';

// const sayHi = (name)=>{
//     console.log(`Hello there ${name}`)
// }

// sayHi(john);
// sayHi(peter);
// sayHi('susan');

// Split the names into smaller files and keep them separate so that the code is manageable. This is the concept of modules

// Modules -- encapsulated code (only share what we want)
// CommonJS -- every file is a module by default



console.log(names);
console.log(altSyn);






sayHi(names.john);
sayHi(names.peter);

