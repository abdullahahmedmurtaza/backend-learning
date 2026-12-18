// Path module --> Allows us to interact with filepath

const path = require('path');


// Tells the path separator for a specific platform
console.log(path.sep);

// 'join' method is used to join path arguments using the platform pecific separator, and also to normalize it. --> pass the values as strings
// extra slashes are also removed.

const filePath = path.join('/content','subfolder','test.txt'); 
console.log(filePath);

// We can also get the basename of any filepath and for that we have.

console.log(path.basename(filePath));

// Another very important method is path.resolve which returns an absolute path. In applications we almost always have to pass and absolute path because of different environments.

const absolute = path.resolve(__dirname,'content','subfolder','test.txt');
console.log(absolute);

