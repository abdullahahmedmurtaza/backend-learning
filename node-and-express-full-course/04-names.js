//local

const john = 'John';
const peter = 'Peter';

//shared

const SUPER_SECRET = 'This is a secret';


console.log(module);

// as we can clearly see the exports object in the modules is empty. 


// using the es6 syntax as the key is exactly the same as the value.
module.exports = {john, peter};

// Now we can access them in another file.
