// Node also allows us to interact with the file system.
// The module 'fs' has two flavors 
// Sync -- blocking
// Async -- non-blocking

// A good practice is to destructure only the methods you need

const {readFileSync, writeFileSync} = require('fs');

// The reading methods usually require two parameters: the path, and the encoding so that node knows how to decode the contents. Usually, the encoding is utf-8


console.log('starting task....');

console.log(readFileSync('./content/first.txt','utf-8'));
console.log(readFileSync('./content/second.txt','utf-8'));


// Writing
// Creates a file if it does not exist.
// by default it overrides all the contents of the file.
// an options flag can be specified for appending the new contents.
writeFileSync('./content/result-sync.txt',`The result is : ${readFileSync('./content/first.txt','utf-8')} and ${readFileSync('./content/second.txt','utf-8')}`,{flag: 'a'});


console.log('starting another task...');